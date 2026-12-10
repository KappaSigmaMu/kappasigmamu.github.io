// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useGLTF } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { CanaryAnimator, clipsWithExtras } from '../rig/canaryAnimator'
import { createLegMotion } from '../rig/canaryLegs'
import { createPlumage } from '../rig/canaryPlumage'
import { createScan } from '../rig/canaryScan'
import { subdivideCanary } from '../rig/subdivideCanary'
import { fitOffsets, trianglesOf } from '../rig/swapFit'
import { DAVID_CROWN } from './DavidStage'
import { FLIGHT, flightCamera, lookQuaternion } from './davidFlight'
import { CANARY_SCALE, CANARY_URL } from './PolygonalCanary'

const RIGGED_CANARY_URL = `${process.env.PUBLIC_URL || ''}/static/canary-rigged.glb`

// Beak-to-tail world length of canary.glb in 3D.
const CANARY_3D_LENGTH = 1.736
const CANARY_3D_ORIGIN = new THREE.Vector3(0, -0.128, 0.004)

// The rigged bird takes over from the 3D wireframe bird, a different mesh in a different pose.
// Fitted onto its surface it starts out identical, then relaxes into its own shape.
const SWAP_FIT_RELAX = [0.28, 0.6]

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

// Per-vertex offsets, applied after skinning, that morph the rigged bird posed as it takes over
// (idle frame 0, standing on the 3D grid) onto the 3D wireframe bird.
function addSwapFit(meshes, wires, staticGeometry) {
  const staticMatrix = new THREE.Matrix4()
    .makeRotationX(Math.PI / 2)
    .scale(new THREE.Vector3().setScalar(CANARY_SCALE))
  const triangles = trianglesOf(staticGeometry, staticMatrix)
  const local = new THREE.Vector3()
  const inverse = new THREE.Matrix4()
  const fits = new Map()
  for (const mesh of meshes) {
    if (!mesh.isSkinnedMesh) continue
    const count = mesh.geometry.attributes.position.count
    const world = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      mesh.getVertexPosition(i, local).applyMatrix4(mesh.matrixWorld).toArray(world, i * 3)
    }
    const offsets = fitOffsets(world, triangles)
    inverse.copy(mesh.matrixWorld).invert()
    const fit = new Float32Array(count * 3)
    const target = new THREE.Vector3()
    for (let i = 0; i < count; i += 1) {
      mesh.getVertexPosition(i, local)
      target.fromArray(world, i * 3)
      target.x += offsets[i * 3]
      target.y += offsets[i * 3 + 1]
      target.z += offsets[i * 3 + 2]
      target.applyMatrix4(inverse).sub(local).toArray(fit, i * 3)
    }
    // The contour shells share these attributes.
    mesh.geometry.setAttribute('swapFit', new THREE.BufferAttribute(fit, 3))
    fits.set(mesh, fit)
  }
  // Scan wires are de-indexed copies of their parent's geometry.
  for (const wire of wires) {
    const fit = fits.get(wire.parent)
    const index = wire.parent.geometry.index
    const count = wire.geometry.attributes.position.count
    const wireFit = new Float32Array(count * 3)
    for (let k = 0; k < count; k += 1) {
      const j = (index ? index.getX(k) : k) * 3
      wireFit[k * 3] = fit[j]
      wireFit[k * 3 + 1] = fit[j + 1]
      wireFit[k * 3 + 2] = fit[j + 2]
    }
    wire.geometry.setAttribute('swapFit', new THREE.BufferAttribute(wireFit, 3))
  }
}

function buildRigRuntime(gltf, gl, staticGeometry) {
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
  animator.freeze(0)
  rig.updateMatrixWorld(true)

  const bounds = new THREE.Box3().setFromObject(rig, true)
  const center = bounds.getCenter(new THREE.Vector3())
  const size = bounds.getSize(new THREE.Vector3())
  rig.position.set(-center.x, -bounds.min.y, -center.z)

  const uScan = { value: 1 }
  const uGlitch = { value: 0 }
  const uGlitchTime = { value: 0 }
  const uSwapFit = { value: 0 }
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
    surfaceFill,
    uScan,
    uGlitch,
    uGlitchTime,
    uSwapFit
  })
  const scan = createScan(resources, meshes, {
    uScan,
    uGlitch,
    uGlitchTime,
    uSwapFit,
    quality
  })
  meshes.forEach((mesh) => {
    mesh.material = plumage.material
  })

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
  fitted.scale.setScalar(1 / Math.max(size.z, 0.001))
  hero.add(fitted)

  hero.scale.setScalar(CANARY_3D_LENGTH)
  hero.position.copy(CANARY_3D_ORIGIN)
  animator.freeze(0)
  hero.updateMatrixWorld(true)
  addSwapFit(meshes, scan.wires, staticGeometry)

  const feet = ['leg_left_foot_end', 'leg_right_foot_end'].map((name) => rig.getObjectByName(name))
  const footWorldA = new THREE.Vector3()
  const footWorldB = new THREE.Vector3()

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

  return {
    hero,
    animator,
    scan,
    state,
    placeFeetAt,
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
    uSwapFit,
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

function FlyingCanary({ stageRef, reducedMotion, onReady }) {
  const gltf = useGLTF(RIGGED_CANARY_URL)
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
    const runtime = buildRigRuntime(gltf, gl, staticNodes.canary.geometry)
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

    onReady?.(true)
    return () => {
      stage.triggerCanaryGlitch = null
      stage.canaryHit = null
      stage.pokeCanary = null
      onReady?.(false)
      container.remove(runtime.hero)
      runtime.dispose()
      runtimeRef.current = null
    }
  }, [gltf, staticNodes, gl, camera, stageRef, onReady])

  useFrame((_, rawDelta) => {
    const r = runtimeRef.current
    if (!r) return
    const dt = Math.min(rawDelta, 1 / 20)
    const s = stageRef.current
    const transition = s.transition
    r.clock += dt

    const phase = s.phase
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
        r.startRel.subVectors(CANARY_3D_ORIGIN, transition.from.pos)
          .applyQuaternion(qTemp.invert())
          .multiplyScalar(CANARY_PERCH_LENGTH / CANARY_3D_LENGTH)
      }
    }

    if (phase === '3d->david') {
      const t = transition.time
      const dir = transition.dir
      r.scan.setScan(0.5 + 0.5 * smoothstep(0.02, 0.55, t))
      r.uSwapFit.value = 1 - smoothstep(SWAP_FIT_RELAX[0], SWAP_FIT_RELAX[1], t)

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
        // Standing in for the 3D wireframe canary while the plumage fills in.
        r.hero.scale.setScalar(CANARY_3D_LENGTH)
        r.hero.position.copy(CANARY_3D_ORIGIN)
        r.hero.quaternion.identity()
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
  })

  return <group ref={containerRef} />
}

export { CANARY_3D_LENGTH, CANARY_3D_ORIGIN, FlyingCanary, RIGGED_CANARY_URL }
