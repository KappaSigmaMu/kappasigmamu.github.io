/**
 * CanaryAnimator: the state machine behind the single rigged canary (CANARY-RIG-PLAN.md §6).
 *
 * Plain JS with no React and no drei, like the rest of src/pages/game/**. It owns one raw
 * THREE.AnimationMixer over one skeleton and plays the clips of one GLB by name:
 *
 *   idle walk hop takeoff flap glide bound land       states, one clip each
 *   bank_left bank_right                              additive layers, driven by setBank()
 *
 * A state whose clip is not in the GLB is unavailable: request() ignores it and returns
 * false. Nothing is faked.
 *
 * Clip markers come from `clip.userData` (glTF animation `extras`). GLTFLoader drops extras, so
 * run the loaded gltf through clipsWithExtras() before building the animator:
 *   loop         true for loops, false for one-shots. Omitted: the table in LOOPING decides.
 *   liftoff      seconds into the clip where the feet leave the ground  (event 'liftoff')
 *   touchdown    seconds into the clip where the feet touch down        (event 'touchdown')
 *   syncPhases   on `flap` only: { glide: φg, bound: φb }, flap-cycle phases in 0..1
 *
 * Runtime rules, all from the r185 traps listed in §6:
 *   - One-shots are LoopOnce + clampWhenFinished. The mixer's 'finished' event only records the
 *     action; update() acts on it after mixer.update(), and only for the current state's action.
 *   - Phase-synced transitions (flap→glide at φg, flap→bound at φb) detect the crossing, put the
 *     outgoing clip at exactly φ·duration, pause it, and crossFadeTo(warp = false).
 *   - fadeOut always starts at weight 1, so a request that arrives mid-fade is queued until the
 *     fade completes. At most two state actions are ever active.
 *   - PropertyMixer writes a bone only when its blended value changed, so a post-mixer override
 *     accumulates. setPostUpdate() caches each bone's pre-override quaternion, restores it before
 *     mixer.update() and lets the hook re-apply its override after.
 *   - The hybrid GLB shows the ground wing on idle/walk/hop and the flight wings elsewhere; the
 *     clips swap the two sets by scale (1 ↔ 1e-3) at their `crossover` marker (takeoff, land),
 *     and the mixer lerps scale, so a crossfade between clips that show different sets would show
 *     two half-size wings. The clips never fade across the swap on their own; the animator keeps
 *     it that way by holding an outgoing clip that has not yet reached its crossover, and the
 *     additive bank layer carries no visibility scale tracks.
 *   - makeClipAdditive matches tracks by name, so bank clips whose tracks are not all in `glide`
 *     are refused instead of staying absolute. Bank clips need two keys (duration > 0).
 */
import {
  AdditiveAnimationBlendMode,
  AnimationMixer,
  AnimationUtils,
  LoopOnce,
  LoopRepeat,
  Quaternion
} from 'three'

const STATES = ['idle', 'walk', 'hop', 'takeoff', 'flap', 'glide', 'bound', 'land']

const LOOPING = {
  idle: true,
  walk: true,
  hop: false,
  takeoff: false,
  flap: true,
  glide: true,
  bound: true,
  land: false
}

/** Requests the state diagram (§6) accepts. Finished one-shots leave by themselves. */
const TRANSITIONS = {
  idle: ['walk', 'hop', 'takeoff'],
  walk: ['idle', 'hop', 'takeoff'],
  hop: ['takeoff'],
  takeoff: [],
  flap: ['glide', 'bound', 'land'],
  glide: ['flap', 'land'],
  bound: ['flap', 'land'],
  land: ['flap']
}

/** A state is only offered when the clip its automatic exit or phase sync needs exists too. */
const REQUIRES = {
  hop: ['idle'],
  takeoff: ['flap'],
  glide: ['flap'],
  bound: ['flap'],
  land: ['idle']
}

/** Crossfade lengths in seconds. Phase transitions stay inside the plan's 0.1–0.3 s. */
const FADE = {
  ground: 0.25,
  hop: 0.12,
  hopEnd: 0.2,
  takeoff: 0.15,
  takeoffToFlap: 1 / 30,
  toGlide: 0.2,
  glideToFlap: 0.2,
  toBound: 0.1,
  boundToFlap: 0.1,
  toLand: 0.25,
  landAbort: 0.25,
  landEnd: 0.15
}

const BANK_CLIPS = ['bank_left', 'bank_right']

/**
 * Scale tracks that switch a wing set on and off in the hybrid GLB (1 = shown, 1e-3 = hidden
 * inside the body): the flight cards' humerus and scapula, and the ground wing's shadow joints.
 */
const VISIBILITY_SCALE = /^(wing_(left|right)_(humerus|scapula)|legacy_wing_\w+)\.scale$/
const AIRBORNE = ['flap', 'glide', 'bound']
const BANK_RATE = 10 // 1/s, how fast bank weights follow the requested roll
const FLAP_RATE_MIN = 1.0
const FLAP_RATE_MAX = 2.4
const MAX_DT = 1 / 20

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

/** True when the loop position went from `prev` past `phase` to `cur` (all in 0..1, mod 1). */
const crossed = (prev, cur, phase) => {
  if (cur >= prev) return prev < phase && phase <= cur
  return phase > prev || phase <= cur
}

const fract = (v) => v - Math.floor(v)

/**
 * GLTFLoader (r185) drops animation `extras`, so `clip.userData` comes back empty and every
 * marker (loop, syncPhases, liftoff, touchdown) would silently be missing. This copies each
 * clip's extras from the parsed glTF JSON into `clip.userData`; call it on the object useGLTF
 * (or GLTFLoader) returns and use the returned clips. Idempotent.
 *
 * @param {{ animations: import('three').AnimationClip[], parser?: { json?: { animations?: { name?: string, extras?: object }[] } } }} gltf
 * @returns {import('three').AnimationClip[]}
 */
const clipsWithExtras = (gltf) => {
  const defs = gltf.parser?.json?.animations || []
  gltf.animations.forEach((clip, i) => {
    const def = defs[i]
    if (!def || (def.name && def.name !== clip.name)) return
    if (def.extras && typeof def.extras === 'object') Object.assign(clip.userData, def.extras)
  })
  return gltf.animations
}

class CanaryAnimator {
  /**
   * @param {import('three').Object3D} root  the scene that holds the skeleton
   * @param {import('three').AnimationClip[]} clips
   * @param {{ initial?: string, cruise?: boolean, flapRate?: number, random?: () => number }} [opts]
   *   cruise    flap-bound flight: 3–6 flaps, then a 0.2–0.3 s bound, repeated while flapping
   *   random    RNG for the cruise counts; injectable so tests are deterministic
   */
  constructor(root, clips, opts = {}) {
    this._root = root
    this._mixer = new AnimationMixer(root)
    this._random = opts.random || Math.random
    this._cruise = Boolean(opts.cruise)
    this._flapRate = clamp(opts.flapRate ?? 1, FLAP_RATE_MIN, FLAP_RATE_MAX)
    this._listeners = { state: new Set(), liftoff: new Set(), touchdown: new Set() }
    this._disposed = false

    this._clips = {}
    clips.forEach((clip) => {
      this._clips[clip.name] = clip
    })

    this._actions = {}
    STATES.forEach((name) => {
      const clip = this._clips[name]
      if (!clip) return
      const action = this._mixer.clipAction(clip)
      const loops = typeof clip.userData?.loop === 'boolean' ? clip.userData.loop : LOOPING[name]
      if (loops) {
        action.setLoop(LoopRepeat, Infinity)
      } else {
        action.setLoop(LoopOnce, 1)
        action.clampWhenFinished = true
      }
      this._actions[name] = action
    })

    this._finished = new Set()
    this._mixer.addEventListener('finished', (event) => this._finished.add(event.action))

    this._state = null
    this._action = null
    this._fade = null // { from, to, remaining } while a crossfade runs
    this._queued = null // latest request that arrived mid-fade
    this._pending = null // { to } flap transition waiting for its sync phase
    this._fired = { liftoff: false, touchdown: false }
    this._stateTime = 0
    this._flapsLeft = 0
    this._boundHold = 0

    this._post = null // { fn, bones, cache }

    this._initBank()

    const first = [opts.initial, ...STATES].find((name) => name && this.available(name))
    if (first) this._go(first, { fade: 0 })
  }

  /** Current state. A queued or phase-pending request is not reported until it starts. */
  get state() {
    return this._state
  }

  get cruise() {
    return this._cruise
  }

  get flapRate() {
    return this._flapRate
  }

  get bank() {
    return this._bank
  }

  /** Every state that can be requested, in diagram order. */
  get states() {
    return STATES.filter((name) => this.available(name))
  }

  /** Clip present, its exit/sync partners present, and (glide, bound) its flap marker valid. */
  available(state) {
    if (!STATES.includes(state) || !this._actions[state]) return false
    if (!(REQUIRES[state] || []).every((need) => this._actions[need])) return false
    if (state === 'glide' || state === 'bound') return this._syncPhase(state) !== null
    return true
  }

  /**
   * Ask for a state. Returns false when the state is unavailable or the diagram has no such
   * edge from the current state (hop, takeoff and one-shots leave on their own). Returns true
   * when the request was accepted: started now, queued behind a running crossfade, or armed
   * to fire when the flap cycle reaches the matching phase.
   */
  request(state) {
    if (this._disposed || !this.available(state)) return false
    if (this._fade) {
      if (state === this._state) {
        this._queued = null
        this._pending = null
        return true
      }
      if (!this._canGo(this._state, state)) return false
      this._queued = state
      return true
    }
    return this._begin(state)
  }

  /** Roll input -1..1: -1 = bank_left, +1 = bank_right. Applied only while airborne. */
  setBank(value) {
    this._bank = clamp(Number.isFinite(value) ? value : 0, -1, 1)
  }

  /** Flap tempo as a timeScale on the `flap` clip, 1.0–2.4 (5–12 Hz for a 0.2 s clip). */
  setFlapRate(rate) {
    this._flapRate = clamp(Number.isFinite(rate) ? rate : 1, FLAP_RATE_MIN, FLAP_RATE_MAX)
    const flap = this._actions.flap
    if (flap) flap.timeScale = this._flapRate
  }

  setCruise(enabled) {
    this._cruise = Boolean(enabled)
  }

  /**
   * Hook that runs after every mixer update, for overrides such as head stabilization.
   * `bones` are the objects whose quaternion the hook overwrites: the animator caches the
   * mixer's own value for each after mixer.update() and restores it before the next one, so the
   * override never accumulates. Pass null to remove the hook.
   *
   * @param {((root: import('three').Object3D, dt: number) => void) | null} fn
   * @param {import('three').Object3D[]} [bones]
   */
  setPostUpdate(fn, bones = []) {
    this._restorePost()
    this._post = fn ? { fn, bones, cache: bones.map(() => new Quaternion()), primed: false } : null
  }

  /** Subscribe to 'state' (state, previous), 'liftoff' or 'touchdown' ({ state, time }). */
  on(event, fn) {
    const set = this._listeners[event]
    if (!set) throw new Error(`CanaryAnimator: unknown event '${event}'`)
    set.add(fn)
    return () => set.delete(fn)
  }

  update(dt) {
    if (this._disposed) return
    dt = Number.isFinite(dt) ? clamp(dt, 0, MAX_DT) : 0
    const action = this._action
    if (!action) return

    const prevTime = action.time
    this._tickBank(dt)
    this._evaluate(dt)
    this._stateTime += dt
    this._fireMarkers(action)
    if (this._state === 'flap') this._countFlaps(prevTime, dt)

    if (this._fade) {
      this._fade.remaining -= dt
      if (this._fade.remaining > 0) return
      this._endFade()
      // A request queued behind the fade may already have started a state or another fade.
      if (this._fade || this._action !== action) return
    }

    if (this._finished.has(action)) {
      this._finished.delete(action)
      this._onFinished()
      return
    }

    if (this._state === 'flap') this._tickFlap(prevTime, action.time, dt)
    else if (this._state === 'bound') this._tickBound()
  }

  /**
   * Review helper: settle any crossfade and pose the current clip at `time` seconds, wrapped for
   * loops and clamped for one-shots. The caller then stops calling update() to hold the pose.
   * @param {number} time
   */
  freeze(time) {
    const action = this._action
    if (this._disposed || !action) return
    if (this._fade) this._endFade()
    const current = this._action
    const duration = current.getClip().duration
    const t = Number.isFinite(time) ? time : 0
    current.time =
      current.loop === LoopRepeat && duration > 0
        ? ((t % duration) + duration) % duration
        : clamp(t, 0, duration)
    this._tickBank(0, true)
    this._evaluate(0)
  }

  dispose() {
    if (this._disposed) return
    this._disposed = true
    this._restorePost()
    this._post = null
    this._mixer.stopAllAction()
    this._mixer.uncacheRoot(this._root)
    Object.values(this._listeners).forEach((set) => set.clear())
    this._finished.clear()
    this._fade = null
    this._queued = null
    this._pending = null
  }

  // --- transitions -------------------------------------------------------------------------

  _canGo(from, to) {
    return (TRANSITIONS[from] || []).includes(to)
  }

  /** The flap-cycle phase (0..1) where `flap` meets `state`, or null when the GLB lacks it. */
  _syncPhase(state) {
    const phase = this._clips.flap?.userData?.syncPhases?.[state]
    return Number.isFinite(phase) && phase >= 0 && phase < 1 ? phase : null
  }

  _flapTime(phase) {
    return phase * this._clips.flap.duration
  }

  /** Start a validated request from an idle (no crossfade running) animator. */
  _begin(state) {
    const from = this._state
    if (state === from) {
      this._pending = null
      return true
    }
    if (!this._canGo(from, state)) return false

    if (from === 'flap' && (state === 'glide' || state === 'bound')) {
      this._pending = { to: state }
      return true
    }
    if (state === 'flap' && (from === 'glide' || from === 'bound')) {
      this._go('flap', {
        fade: from === 'glide' ? FADE.glideToFlap : FADE.boundToFlap,
        startTime: this._flapTime(this._syncPhase(from))
      })
      return true
    }
    if (from === 'land' && state === 'flap') {
      if (this._touchedDown()) return false
      this._go('flap', { fade: FADE.landAbort })
      return true
    }
    if (state === 'land') {
      this._go('land', { fade: FADE.toLand })
      return true
    }

    const fade =
      state === 'hop' ? FADE.hop : state === 'takeoff' ? FADE.takeoff : FADE.ground
    this._go(state, { fade })
    return true
  }

  _touchedDown() {
    const action = this._actions.land
    const marker = this._clips.land.userData?.touchdown
    const at = Number.isFinite(marker) ? marker : this._clips.land.duration
    return action.time >= at
  }

  /**
   * Crossfade from the current action to `next`. No validation: callers checked the diagram.
   * @param {{ fade: number, startTime?: number, pauseFromAt?: number }} o
   *   pauseFromAt: put the outgoing clip at this time and pause it before fading (phase syncs).
   *   An outgoing clip that has not reached its `crossover` marker (the frame where the hybrid
   *   GLB swaps the ground wing for the flight wings) is held where it is when the fade would run
   *   past it, so a land abort never blends the two wing sets.
   */
  _go(next, { fade, startTime = 0, pauseFromAt } = {}) {
    const from = this._action
    const to = this._actions[next]
    const previous = this._state

    this._pending = null
    this._queued = null
    this._finished.delete(to)

    to.reset()
    to.time = startTime
    to.timeScale = next === 'flap' ? this._flapRate : 1
    to.play()

    if (from && from !== to && fade > 0) {
      const crossover = from.getClip().userData?.crossover
      if (
        pauseFromAt === undefined &&
        Number.isFinite(crossover) &&
        from.time < crossover &&
        from.time + fade * from.timeScale >= crossover
      ) {
        pauseFromAt = from.time
      }
      if (pauseFromAt !== undefined) {
        from.time = pauseFromAt
        from.paused = true
      }
      from.crossFadeTo(to, fade, false)
      this._fade = { from, to, remaining: fade }
    } else {
      if (from && from !== to) from.stop()
      this._fade = null
    }

    this._action = to
    this._state = next
    this._stateTime = 0
    this._fired = { liftoff: false, touchdown: false }
    if (next === 'flap') this._flapsLeft = 3 + Math.floor(this._random() * 4) // 3..6
    if (next === 'bound') this._boundHold = 0.2 + this._random() * 0.1 // 0.2..0.3 s

    this._emit('state', next, previous)
  }

  _endFade() {
    const { from, to } = this._fade
    this._fade = null
    // A fade cut short (freeze()) leaves the incoming action at its fade-in weight, often 0.
    to.setEffectiveWeight(1) // also stops the fade-in
    from.stop()
    this._finished.delete(from)
    const queued = this._queued
    this._queued = null
    if (queued) this._begin(queued)
  }

  /** The current one-shot ran to its end: take its automatic exit. */
  _onFinished() {
    switch (this._state) {
      case 'hop':
        this._go('idle', { fade: FADE.hopEnd })
        break
      case 'takeoff':
        this._go('flap', { fade: FADE.takeoffToFlap })
        break
      case 'land':
        this._go('idle', { fade: FADE.landEnd })
        break
      default:
        break
    }
  }

  /** One cruise wing beat is one wrap of the `flap` loop; a beat that ends mid-fade still counts. */
  _countFlaps(prevTime, dt) {
    if (this._flapsLeft <= 0) return
    const action = this._action
    const wraps = Math.floor((prevTime + dt * action.timeScale) / action.getClip().duration)
    this._flapsLeft = Math.max(0, this._flapsLeft - wraps)
  }

  /** Flap bookkeeping: arming the cruise bound, and firing the armed phase transition. */
  _tickFlap(prevTime, curTime, dt) {
    const action = this._action
    const duration = action.getClip().duration
    const p0 = fract(prevTime / duration)
    const p1 = fract(curTime / duration)
    const sweep = (dt * action.timeScale) / duration
    const hit = (phase) => sweep >= 1 || crossed(p0, p1, phase)

    if (!this._pending && this._cruise && this._flapsLeft <= 0 && this.available('bound')) {
      this._pending = { to: 'bound' }
    }
    if (!this._pending) return

    const target = this._pending.to
    const phase = this._syncPhase(target)
    if (phase === null || !hit(phase)) return

    this._go(target, {
      fade: target === 'glide' ? FADE.toGlide : FADE.toBound,
      pauseFromAt: this._flapTime(phase)
    })
    // The mixer already advanced `flap` past φ this frame. Re-evaluate at dt = 0 so the frame
    // that is rendered shows the outgoing clip exactly at φ, not a fraction of a frame later.
    this._evaluate(0)
  }

  _tickBound() {
    if (!this._cruise || this._stateTime < this._boundHold) return
    this._go('flap', { fade: FADE.boundToFlap, startTime: this._flapTime(this._syncPhase('bound')) })
  }

  // --- mixer -------------------------------------------------------------------------------

  _evaluate(dt) {
    this._restorePost()
    this._mixer.update(dt)
    const post = this._post
    if (!post) return
    post.bones.forEach((bone, i) => post.cache[i].copy(bone.quaternion))
    post.primed = true
    post.fn(this._root, dt)
  }

  _restorePost() {
    const post = this._post
    if (!post || !post.primed) return
    post.bones.forEach((bone, i) => bone.quaternion.copy(post.cache[i]))
    post.primed = false
  }

  _fireMarkers(action) {
    if (action !== this._action) return
    const data = action.getClip().userData || {}
    ;['liftoff', 'touchdown'].forEach((name) => {
      const at = data[name]
      if (this._fired[name] || !Number.isFinite(at) || action.time < at) return
      this._fired[name] = true
      this._emit(name, { state: this._state, time: at })
    })
  }

  // --- bank --------------------------------------------------------------------------------

  _initBank() {
    this._bank = 0
    this._bankWeights = [0, 0]
    this._bankActions = [null, null]
    const glide = this._clips.glide
    if (!glide) return
    const glideTracks = new Map(glide.tracks.map((t) => [t.name, t.ValueTypeName]))
    BANK_CLIPS.forEach((name, i) => {
      const source = this._clips[name]
      if (!source) return
      const problem =
        source.duration <= 0
          ? 'has duration 0 (a 1-key clip drives action.time to NaN)'
          : source.tracks.find((t) => glideTracks.get(t.name) !== t.ValueTypeName)
            ? 'has tracks that `glide` lacks (they would stay absolute)'
            : null
      if (problem) {
        // eslint-disable-next-line no-console
        console.warn(`CanaryAnimator: ${name} ${problem}; bank is disabled for it`)
        return
      }
      // makeClipAdditive rewrites the clip in place, and the caller's clip may be cached. The
      // additive layer also drops the wing-visibility scales: added on top of a hidden set
      // (1e-3) a bank delta would push that scale negative and turn the hidden wing inside out.
      const clip = source.clone()
      clip.tracks = clip.tracks.filter((t) => !VISIBILITY_SCALE.test(t.name))
      AnimationUtils.makeClipAdditive(clip, 0, glide)
      const action = this._mixer.clipAction(clip, undefined, AdditiveAnimationBlendMode)
      action.setLoop(LoopRepeat, Infinity)
      action.play()
      action.enabled = false
      this._bankActions[i] = action
    })
  }

  _tickBank(dt, snap = false) {
    const target = AIRBORNE.includes(this._state) ? this._bank : 0
    const previous = this._bankWeights[1] - this._bankWeights[0]
    let signed = previous + (target - previous) * (snap ? 1 : 1 - Math.exp(-BANK_RATE * dt))
    if (target === 0 && Math.abs(signed) < 1e-3) signed = 0
    for (let i = 0; i < this._bankActions.length; i++) {
      const action = this._bankActions[i]
      if (!action) continue
      const weight = Math.max(0, i === 0 ? -signed : signed)
      this._bankWeights[i] = weight
      action.enabled = weight > 0
      action.setEffectiveWeight(weight)
    }
  }

  _emit(event, ...args) {
    ;[...this._listeners[event]].forEach((fn) => fn(...args))
  }
}

export { CanaryAnimator, STATES, clipsWithExtras }
