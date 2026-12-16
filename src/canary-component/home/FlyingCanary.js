// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useGLTF, useTexture } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { CanaryAnimator, clipsWithExtras } from '../rig/canaryAnimator'
import { createLegMotion } from '../rig/canaryLegs'
import { createPlumage } from '../rig/canaryPlumage'
import { createScan } from '../rig/canaryScan'
import { subdivideCanary } from '../rig/subdivideCanary'
import { nextStep, settleMove } from '../canaryMoves'
import { DAVID_CROWN } from './DavidStage'
import { FLIGHT, flightCamera, lookQuaternion } from './davidFlight'
import { CANARY_SCALE, CANARY_URL } from './PolygonalCanary'

const RIGGED_CANARY_URL = `${process.env.PUBLIC_URL || ''}/static/canary-rigged.glb`

// On David the bird keeps real proportions: a domestic canary is about 13 cm beak to tail, an
// adult head about 23.5 cm chin to crown, and David's head runs from y 1.735 to 2.0 in david.glb.
const CANARY_CM = 13
const HEAD_CM = 23.5
const DAVID_HEAD_HEIGHT = 2.0 - 1.735
const CANARY_PERCH_LENGTH = (DAVID_HEAD_HEIGHT * CANARY_CM) / HEAD_CM
const CANARY_PERCH_YAW = 0.95
const HOP_ARC = CANARY_PERCH_LENGTH * 0.45
const ARC = 0.06
const TANGENT_STEP = 1 / 30

const UP = new THREE.Vector3(0, 1, 0)
const AXIS_X = new THREE.Vector3(1, 0, 0)
const AXIS_Z = new THREE.Vector3(0, 0, 1)
const IDENTITY = new THREE.Quaternion()
const AIRBORNE = ['flap', 'glide', 'bound']
const SHOWCASE_HOVER = 0.13
const SHOWCASE_REVEAL = 1.1

function clamp01(value) {
  return Math.max(0, Math.min(1, value))
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

// Member nodes sit on canary.glb vertices, where the rig stands at idle frame 0. Each binds once to
// its nearest rig vertex in that pose, then follows that vertex through skinning.
function bindNodes(meshes) {
  const local = new THREE.Vector3()
  const restMeshes = []
  for (const mesh of meshes) {
    if (!mesh.isSkinnedMesh) continue
    const count = mesh.geometry.attributes.position.count
    const world = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      mesh.getVertexPosition(i, local).applyMatrix4(mesh.matrixWorld).toArray(world, i * 3)
    }
    restMeshes.push({ mesh, world })
  }

  const bindings = new WeakMap()
  return (position, target) => {
    let binding = bindings.get(position)
    if (!binding) {
      let nearest = Infinity
      const anchor = local.fromArray(position)
      for (const { mesh, world } of restMeshes) {
        for (let i = 0; i < world.length; i += 3) {
          const distance = target.fromArray(world, i).distanceToSquared(anchor)
          if (distance < nearest) {
            nearest = distance
            binding = { mesh, index: i / 3 }
          }
        }
      }
      bindings.set(position, binding)
    }
    binding.mesh.getVertexPosition(binding.index, target).applyMatrix4(binding.mesh.matrixWorld)
  }
}

function buildRigRuntime(gltf, gl, staticGeometry, downTexture) {
  const mobile = window.matchMedia?.('(pointer: coarse)').matches
    && Math.min(window.screen.width, window.screen.height) < 768
  const quality = gl.capabilities.maxTextureSize < 4096 || mobile ? 'low' : 'high'

  const hero = new THREE.Group()
  const fitted = new THREE.Group()
  const resources = []
  const skeletons = new Set()
  const meshes = []

  const rig = clone(gltf.scene)
  const clips = clipsWithExtras(gltf)
  const animator = new CanaryAnimator(rig, clips, { initial: 'idle', cruise: false })

  // The rig shares canary.glb's scene frame and idle frame 0 is canary.glb's pose, so at the static
  // bird's transform it covers that bird exactly. `fitted` scales the beak-to-tail length to 1 for
  // the perch; canary.glb's node turns its geometry's +Y into the beak direction.
  staticGeometry.computeBoundingBox()
  const length = staticGeometry.boundingBox.max.y - staticGeometry.boundingBox.min.y
  const length3d = length * CANARY_SCALE

  const uScan = { value: 1 }
  const uGlitch = { value: 0 }
  const uGlitchTime = { value: 0 }
  const surfaceFill = { value: 0.78 }

  rig.traverse((object) => {
    if (!object.isMesh) return
    object.frustumCulled = false
    object.renderOrder = 10
    if (object.skeleton) skeletons.add(object.skeleton)
    if (object.isSkinnedMesh) {
      object.geometry = subdivideCanary(object)
      resources.push(object.geometry)
    }
    meshes.push(object)
  })

  const plumage = createPlumage(resources, meshes, {
    quality,
    downTexture,
    surfaceFill,
    uScan,
    uGlitch,
    uGlitchTime
  })
  const scan = createScan(resources, meshes, {
    uScan,
    uGlitch,
    uGlitchTime,
    quality
  })
  meshes.forEach((mesh) => {
    mesh.material = plumage.material
  })
  // Surfaces the 3D viewer can put on the animated bird instead of its plumage.
  const surfaces = {
    realistic: plumage.material,
    wireframe: new THREE.MeshStandardMaterial({
      emissive: '#23313c', metalness: 0.45, roughness: 0.4, transparent: true
    }),
    solid: new THREE.MeshStandardMaterial({
      color: '#d9dee8', metalness: 0.35, roughness: 0.42, flatShading: true
    })
  }
  // Follow the original triangles, not the extra subdivisions used to smooth the feathers.
  surfaces.wireframe.onBeforeCompile = (shader) => {
    shader.vertexShader = `attribute vec3 scanCoarseBarycentric; varying vec3 vEdge;\n` +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvEdge = scanCoarseBarycentric;')
    shader.fragmentShader = `varying vec3 vEdge;\n` + shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      vec3 distancePx = vEdge / max(fwidth(vEdge), vec3(0.00001));
      diffuseColor.a *= 1.0 - smoothstep(0.12, 0.80, min(min(distancePx.x, distancePx.y), distancePx.z));
      if (diffuseColor.a < 0.02) discard;
    `)
  }
  resources.push(surfaces.wireframe, surfaces.solid)

  const legs = createLegMotion(rig)
  const state = {
    turn: 0,
    airborne: false,
    pace: 1
  }
  animator.setPostUpdate((_, dt) => {
    legs.apply(dt, state.turn, state.airborne, state.pace)
  }, legs.bones)
  animator.on('liftoff', ({ state: animState }) => {
    if (animState === 'takeoff') state.airborne = true
  })

  fitted.add(rig)
  fitted.scale.setScalar(1 / length)
  hero.add(fitted)

  hero.scale.setScalar(length3d)
  animator.freeze(0)
  hero.updateMatrixWorld(true)
  const sampleRigNode = bindNodes(meshes)

  const feet = ['leg_left_foot_end', 'leg_right_foot_end'].map((name) => rig.getObjectByName(name))
  const footWorldA = new THREE.Vector3()
  const footWorldB = new THREE.Vector3()

  const feetCenter = (out) => {
    hero.updateMatrixWorld(true)
    if (!feet[0] || !feet[1]) return out.set(hero.position.x, hero.position.z)
    feet[0].getWorldPosition(footWorldA)
    feet[1].getWorldPosition(footWorldB)
    return out.set((footWorldA.x + footWorldB.x) * 0.5, (footWorldA.z + footWorldB.z) * 0.5)
  }

  // Shift hero so the feet straddle target.xz and the lower foot touches target.y.
  const placeFeetAt = (target) => {
    hero.updateMatrixWorld(true)
    if (!feet[0] || !feet[1]) {
      hero.position.copy(target)
      return
    }
    feet[0].getWorldPosition(footWorldA)
    feet[1].getWorldPosition(footWorldB)
    hero.position.x += target.x - (footWorldA.x + footWorldB.x) * 0.5
    hero.position.y += target.y - Math.min(footWorldA.y, footWorldB.y)
    hero.position.z += target.z - (footWorldA.z + footWorldB.z) * 0.5
  }

  const perch = { pos: new THREE.Vector3(), quat: new THREE.Quaternion() }
  const setPerch = (yaw) => {
    hero.scale.setScalar(CANARY_PERCH_LENGTH)
    hero.quaternion.setFromAxisAngle(UP, yaw)
    placeFeetAt(DAVID_CROWN)
    perch.pos.copy(hero.position)
    perch.quat.copy(hero.quaternion)
  }

  const bankable = Boolean(animator.available('glide') && animator._bankActions.some(Boolean))
  const animations = [
    ...animator.states,
    ...(bankable ? ['bank_left', 'bank_right'] : [])
  ]

  return {
    hero,
    length3d,
    animator,
    animations,
    sampleRigNode,
    meshes,
    surfaces,
    surface: 'realistic',
    showcase: false,
    // The view settings' move, and the move the bird is heading for once one-shots settle.
    move: null,
    goal: 'none',
    showcaseReveal: 1,
    showcaseLift: 0,
    scan,
    state,
    placeFeetAt,
    feetCenter,
    perch,
    setPerch,
    perchYaw: CANARY_PERCH_YAW,
    // Start of the flight in camera space, scaled down to perch size (set per transition).
    startRel: new THREE.Vector3(),
    transitionId: -1,
    lastTime: 0,
    hop: null,
    glitchRemaining: 0,
    glitchDuration: 0,
    glitchKind: 'periodic',
    nextGlitchAt: 5.5,
    clock: 0,
    dispose: () => {
      animator.dispose()
      scan.dispose()
      skeletons.forEach((skeleton) => skeleton.dispose())
      resources.forEach((resource) => resource.dispose())
    }
  }
}

// Compute crisp multi-pulse brand-book glitch strength (0..1) over a burst window.
function evalGlitchEnvelope(elapsed, duration, kind) {
  if (duration <= 0 || elapsed < 0 || elapsed >= duration) return 0
  const u = elapsed / duration
  if (kind === 'landing' || kind === 'tap') {
    // Starts full wireframe flash, stutters cleanly back to solid yellow.
    if (u < 0.22) return 0.98
    if (u < 0.34) return 0.15
    if (u < 0.56) return 0.92
    if (u < 0.68) return 0.08
    if (u < 0.84) return 0.65
    return 0
  }
  // Short staccato brand-book glitch while idle on David's head.
  if (u < 0.28) return 0.88
  if (u < 0.45) return 0.1
  if (u < 0.78) return 0.76
  return 0
}

const camPose = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 30, reveal: 0 }
const camQuat = new THREE.Quaternion()
const endRel = new THREE.Vector3()
const point0 = new THREE.Vector3()
const point1 = new THREE.Vector3()
const point2 = new THREE.Vector3()
const tangent = new THREE.Vector3()
const nextTangent = new THREE.Vector3()
const flightQuat = new THREE.Quaternion()
const qTemp = new THREE.Quaternion()
const feetPos = new THREE.Vector3()
const hopTarget = new THREE.Vector3()
const hitCenter = new THREE.Vector3()
const hitEdge = new THREE.Vector3()

/**
 * Bird position at time t of the 3D -> David flight. The bird is kept in camera space: its
 * depth grows geometrically from the start to the perch and its screen position glides onto
 * the perch, so it always stays between the camera and David and shrinks at an even rate.
 */
function flightPoint(t, transition, r, out) {
  flightCamera(t, transition.from, transition.to, camPose)
  lookQuaternion(camPose.pos, camPose.target, camQuat)
  endRel.subVectors(r.perch.pos, camPose.pos).applyQuaternion(camQuat.invert())
  camQuat.invert()

  const span = FLIGHT.touch - FLIGHT.lift
  const travel = smoothstep(FLIGHT.lift, FLIGHT.touch, t)
  const aim = smoothstep(FLIGHT.lift, FLIGHT.lift + span * 0.7, t)
  const startDepth = -r.startRel.z
  const endDepth = -endRel.z
  const depth = Math.exp(lerp(Math.log(startDepth), Math.log(endDepth), travel))
  const x = lerp(r.startRel.x / startDepth, endRel.x / endDepth, aim)
  const y = lerp(r.startRel.y / startDepth, endRel.y / endDepth, aim) + ARC * Math.sin(Math.PI * travel)
  return out.set(x * depth, y * depth, -depth).applyQuaternion(camQuat).add(camPose.pos)
}

function headingOf(vector) {
  return Math.atan2(vector.x, vector.z)
}

function applySurface(r, surface) {
  if (r.surface === surface) return
  r.surface = surface
  r.meshes.forEach((mesh) => {
    mesh.material = r.surfaces[surface]
    mesh.children.forEach((child) => {
      if (child.name.startsWith('contour-plumage')) child.visible = surface === 'realistic'
    })
  })
}

// The rig at the static bird's exact transform: idle frame 0 covers canary.glb, every clip plays
// at that one size.
function placeAtStatic(r, lift = 0) {
  r.hero.scale.setScalar(r.length3d)
  r.hero.quaternion.identity()
  r.hero.position.set(0, lift, 0)
}

// 2D <-> 3D: the rig is the wireframe the white 2D polygons dissolve into, still in idle frame 0.
function holdWire(r, opacity) {
  applySurface(r, 'wireframe')
  r.surfaces.wireframe.opacity = opacity
  r.scan.setScan(1)
  r.scan.setGlitch(0, r.clock)
  if (r.animator.state !== 'idle') r.animator._go('idle', { fade: 0 })
  r.animator.freeze(0)
  r.state.airborne = false
  r.hero.visible = opacity > 0.005
  placeAtStatic(r)
}

// Settled 3D: the rigged bird in the chosen surface, held in idle frame 0 ("Still") or walked
// through the animator's state diagram to the chosen move.
function runShowcase(r, look, dt, reducedMotion) {
  const { animator } = r
  if (!r.showcase) {
    r.showcase = true
    r.move = null
    r.hop = null
    r.scan.setGlitch(0, r.clock)
    r.surface = null
    r.surfaces.wireframe.opacity = 1
  }

  const surface = look.surface
  if (surface !== r.surface && surface === 'realistic') r.showcaseReveal = reducedMotion ? 1 : 0
  applySurface(r, surface)
  // Realistic scans in from the neon wireframe to the yellow plumage.
  if (surface === 'realistic') {
    r.showcaseReveal = Math.min(1, r.showcaseReveal + dt / SHOWCASE_REVEAL)
    r.scan.setScan(0.5 + 0.5 * smoothstep(0, 1, r.showcaseReveal))
  } else {
    r.scan.setScan(1)
  }

  if (look.animation !== r.move) {
    r.move = look.animation
    r.goal = look.animation
    animator.setBank(look.animation === 'bank_left' ? -1 : look.animation === 'bank_right' ? 1 : 0)
  }
  const step = nextStep(animator.state, r.goal)
  if (step) animator.request(step)

  const airborne = AIRBORNE.includes(animator.state)
  r.state.airborne = airborne
  r.state.turn = 0
  if (r.goal === 'none' && animator.state === 'idle') animator.freeze(0)
  else animator.update(dt)

  r.showcaseLift = THREE.MathUtils.damp(r.showcaseLift, airborne ? SHOWCASE_HOVER : 0, 4, dt)
  r.hero.visible = true
  placeAtStatic(r, r.showcaseLift)
  r.hero.updateMatrixWorld(true)
}

function trackFeet(r, stage) {
  stage.feet ??= new THREE.Vector2()
  r.feetCenter(stage.feet)
}

function endShowcase(r) {
  r.showcase = false
  r.showcaseLift = 0
  r.animator.setBank(0)
  r.surfaces.wireframe.opacity = 1
  applySurface(r, 'realistic')
}

function FlyingCanary({ stageRef, reducedMotion, onReady, onAnimationsChange, onAnimationStateChange }) {
  const gltf = useGLTF(RIGGED_CANARY_URL)
  const downTexture = useTexture(`${process.env.PUBLIC_URL || ''}/static/canary-down.webp`)
  const { nodes: staticNodes } = useGLTF(CANARY_URL)
  const { gl, camera } = useThree()
  const containerRef = useRef(null)
  const runtimeRef = useRef(null)
  const reducedRef = useRef(reducedMotion)
  reducedRef.current = reducedMotion

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined
    const stage = stageRef.current
    downTexture.wrapS = downTexture.wrapT = THREE.RepeatWrapping
    downTexture.needsUpdate = true
    const runtime = buildRigRuntime(gltf, gl, staticNodes.canary.geometry, downTexture)
    stage.sampleRigNode = runtime.sampleRigNode
    stage.rigReady = true
    runtimeRef.current = runtime
    container.add(runtime.hero)
    runtime.hero.visible = false

    const glitch = (kind, duration) => {
      runtime.glitchKind = kind
      runtime.glitchDuration = duration
      runtime.glitchRemaining = duration
    }
    stage.triggerCanaryGlitch = (kind = 'landing') => glitch(kind, kind === 'landing' ? 0.6 : 0.28)

    // Screen-space hit test against the perched bird, generous for touch.
    stage.canaryHit = (clientX, clientY, pointerType) => {
      if (stage.phase !== 'david' || !runtime.hero.visible) return false
      const rect = gl.domElement.getBoundingClientRect()
      runtime.hero.getWorldPosition(hitCenter)
      hitCenter.y += CANARY_PERCH_LENGTH * 0.3
      hitEdge.set(1, 0, 0).applyQuaternion(camera.quaternion)
        .multiplyScalar(CANARY_PERCH_LENGTH * 0.5).add(hitCenter)
      hitCenter.project(camera)
      hitEdge.project(camera)
      const x = rect.left + ((hitCenter.x + 1) / 2) * rect.width
      const y = rect.top + ((1 - hitCenter.y) / 2) * rect.height
      const halfLength = Math.hypot((hitEdge.x - hitCenter.x) * rect.width, (hitEdge.y - hitCenter.y) * rect.height) / 2
      const reach = Math.max(halfLength * 1.1, pointerType === 'mouse' ? 12 : 26)
      return Math.hypot(clientX - x, clientY - y) <= reach
    }

    // Tap or click: hop and turn on the crown, or glitch out, at even odds.
    stage.pokeCanary = () => {
      if (reducedRef.current || stage.phase !== 'david' || runtime.hop || runtime.glitchRemaining > 0) return
      if (Math.random() < 0.5 && runtime.animator.state === 'idle' && runtime.animator.request('hop')) {
        const turn = (0.5 + Math.random() * 0.9) * (Math.random() < 0.5 ? -1 : 1)
        runtime.hop = { fromYaw: runtime.perchYaw, toYaw: runtime.perchYaw + turn }
        return
      }
      glitch('tap', 0.6)
    }

    // A one-shot the view settings asked for is done once the bird reaches its exit.
    const offState = runtime.animator.on('state', (next) => {
      runtime.goal = settleMove(runtime.goal, next)
      onAnimationStateChange?.(next)
    })

    onReady?.(true)
    onAnimationsChange?.(runtime.animations)
    onAnimationStateChange?.(runtime.animator.state)
    return () => {
      offState()
      stage.rigShowcase = false
      stage.rigReady = false
      stage.sampleRigNode = null
      onAnimationsChange?.([])
      onAnimationStateChange?.(null)
      stage.triggerCanaryGlitch = null
      stage.canaryHit = null
      stage.pokeCanary = null
      onReady?.(false)
      container.remove(runtime.hero)
      runtime.dispose()
      runtimeRef.current = null
    }
  }, [gltf, downTexture, staticNodes, gl, camera, stageRef, onReady, onAnimationsChange, onAnimationStateChange])

  useFrame((_, rawDelta) => {
    const r = runtimeRef.current
    if (!r) return
    const dt = Math.min(rawDelta, 1 / 20)
    const s = stageRef.current
    const transition = s.transition
    r.clock += dt

    const phase = s.phase
    s.rigShowcase = phase === '3d' && !transition
    if (s.rigShowcase) {
      runShowcase(r, s.look, dt, reducedRef.current)
      trackFeet(r, s)
      return
    }
    if (r.showcase) endShowcase(r)
    if (transition?.key === '2d->3d') {
      holdWire(r, s.wireOpacity)
      trackFeet(r, s)
      return
    }
    const visible = phase === '3d->david' || phase === 'david' || phase === 'david->2d'
    r.hero.visible = visible
    if (!visible) return

    if (transition && transition.id !== r.transitionId) {
      r.transitionId = transition.id
      r.lastTime = transition.time
      if (phase === '3d->david') {
        // A forward flight lands facing the default way; a rewind starts wherever hops left it.
        r.hop = null
        if (transition.dir > 0) {
          r.perchYaw = CANARY_PERCH_YAW
          if (r.animator.state !== 'idle') r.animator._go('idle', { fade: 0 })
          r.animator.freeze(0)
          r.state.airborne = false
        }
        r.setPerch(r.perchYaw)
        lookQuaternion(transition.from.pos, transition.from.target, qTemp)
        r.startRel.copy(transition.from.pos).negate()
          .applyQuaternion(qTemp.invert())
          .multiplyScalar(CANARY_PERCH_LENGTH / r.length3d)
      }
    }

    if (phase === '3d->david') {
      const t = transition.time
      const dir = transition.dir
      r.scan.setScan(0.5 + 0.5 * smoothstep(0.02, 0.55, t))

      // The clip state follows the direction of play: leave the ground as the path starts moving,
      // land as it stops, so a rewind takes off from David's head and lands on the 3D grid.
      const state = r.animator.state
      const untilMove = dir > 0 ? FLIGHT.lift - t : t - FLIGHT.touch
      const untilLanding = dir > 0 ? FLIGHT.touch - t : t - FLIGHT.lift
      if (state === 'idle' && untilMove <= 0.27 && untilLanding > 0.9) {
        r.animator.request('takeoff')
      } else if (AIRBORNE.includes(state) && untilLanding <= 0.6) {
        if (r.animator.request('land')) r.state.airborne = false
      } else if (state === 'flap' && t > 2.2 && t < 2.9) {
        r.animator.request('glide')
      } else if (state === 'glide' && (t <= 2.2 || t >= 2.9)) {
        r.animator.request('flap')
      }
      if (r.animator.state === 'flap') r.animator.setFlapRate(1.85)

      let bank = 0
      if (t < FLIGHT.rebase) {
        // Still on the 3D grid while the plumage fills in.
        placeAtStatic(r)
      } else {
        flightPoint(t, transition, r, point0)
        flightPoint(t + TANGENT_STEP, transition, r, point1)
        flightPoint(t + TANGENT_STEP * 2, transition, r, point2)
        tangent.subVectors(point1, point0)
        nextTangent.subVectors(point2, point1)

        const heading = headingOf(tangent)
        const turnRate = Math.atan2(
          Math.sin(headingOf(nextTangent) - heading),
          Math.cos(headingOf(nextTangent) - heading)
        ) / TANGENT_STEP
        const flare = smoothstep(FLIGHT.touch - 0.7, FLIGHT.touch - 0.2, t)
        const pitch = -Math.atan2(tangent.y, Math.max(Math.hypot(tangent.x, tangent.z), 1e-6))
        bank = Math.max(-0.7, Math.min(0.7, -turnRate * 0.25)) * (1 - flare)
        r.state.turn = turnRate

        flightQuat.setFromAxisAngle(UP, heading)
        qTemp.setFromAxisAngle(AXIS_X, Math.max(-0.55, Math.min(0.55, pitch)) * (1 - flare))
        flightQuat.multiply(qTemp)
        qTemp.setFromAxisAngle(AXIS_Z, bank * 0.8)
        flightQuat.multiply(qTemp)

        r.hero.scale.setScalar(CANARY_PERCH_LENGTH)
        r.hero.quaternion.copy(IDENTITY)
          .slerp(flightQuat, smoothstep(FLIGHT.lift - 0.15, FLIGHT.lift + 0.5, t))
          .slerp(r.perch.quat, smoothstep(FLIGHT.touch - 0.45, FLIGHT.touch, t))
        r.hero.position.copy(point0)

        const touch = smoothstep(FLIGHT.touch - 0.3, FLIGHT.touch, t)
        if (touch > 0) {
          feetPos.copy(point0)
          r.placeFeetAt(DAVID_CROWN)
          r.hero.position.lerpVectors(feetPos, r.hero.position, touch)
        }
      }
      r.animator.setBank(bank)
      r.animator.update(dt)

      if (!reducedMotion && dir > 0 && r.lastTime < FLIGHT.touch && t >= FLIGHT.touch) {
        r.glitchKind = 'landing'
        r.glitchDuration = 0.6
        r.glitchRemaining = 0.6
      }
      r.lastTime = t
      if (t >= FLIGHT.touch) r.nextGlitchAt = r.clock + 4.5 + Math.random() * 5
    } else if (phase === 'david') {
      // Perched on David's head with the idle clip, now and then a hop or a glitch.
      r.state.airborne = false
      r.state.turn = 0
      r.animator.setBank(0)
      r.animator.update(dt)
      r.hero.scale.setScalar(CANARY_PERCH_LENGTH)
      r.scan.setScan(1)

      let yaw = r.perchYaw
      let lift = 0
      if (r.hop) {
        const action = r.animator._actions.hop
        if (r.animator.state === 'hop' && action) {
          const { liftoff, touchdown } = action.getClip().userData
          const p = clamp01((action.time - liftoff) / (touchdown - liftoff))
          yaw = lerp(r.hop.fromYaw, r.hop.toYaw, p * p * (3 - 2 * p))
          lift = Math.sin(Math.PI * p) * HOP_ARC
        } else {
          r.perchYaw = r.hop.toYaw
          yaw = r.perchYaw
          r.hop = null
        }
      }
      r.hero.quaternion.setFromAxisAngle(UP, yaw)
      r.placeFeetAt(hopTarget.copy(DAVID_CROWN).addScaledVector(UP, lift))
      // A tap glitch also tears the bird sideways in steps, like dropped frames.
      if (r.glitchKind === 'tap' && r.glitchRemaining > 0) {
        const tick = Math.floor(r.clock * 24)
        if (tick % 3) {
          const noise = (seed) => (Math.sin(tick * seed) * 43758.5453) % 1
          r.hero.position.x += noise(12.9898) * CANARY_PERCH_LENGTH * 0.5
          r.hero.position.z += noise(78.233) * CANARY_PERCH_LENGTH * 0.5
        }
      }

      if (!reducedMotion && r.glitchRemaining <= 0 && r.clock >= r.nextGlitchAt) {
        r.glitchKind = 'periodic'
        r.glitchDuration = 0.18 + Math.random() * 0.14
        r.glitchRemaining = r.glitchDuration
        r.nextGlitchAt = r.clock + 5.0 + Math.random() * 6.0
      }
    } else if (phase === 'david->2d') {
      const u = clamp01(transition.time / 1.15)
      r.animator.update(dt)
      // Scan yellow back toward wireframe/white as David dissolves, then hide once 2D takes over.
      r.scan.setScan(1 - smoothstep(0.05, 0.55, u))
      if (u > 0.6) r.hero.visible = false
    }

    // Drive glitch shader uniform.
    if (r.glitchRemaining > 0) {
      const elapsed = r.glitchDuration - r.glitchRemaining
      r.scan.setGlitch(evalGlitchEnvelope(elapsed, r.glitchDuration, r.glitchKind), r.clock)
      r.glitchRemaining = Math.max(0, r.glitchRemaining - dt)
      if (r.glitchRemaining === 0) r.scan.setGlitch(0, r.clock)
    } else {
      r.scan.setGlitch(0, r.clock)
    }
  }, -0.5)

  return <group ref={containerRef} />
}

export { FlyingCanary, RIGGED_CANARY_URL }
