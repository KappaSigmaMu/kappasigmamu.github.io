// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useGLTF } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import React, { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { CanaryAnimator, clipsWithExtras } from '../rig/canaryAnimator'
import { createLegMotion } from '../rig/canaryLegs'
import { createPlumage } from '../rig/canaryPlumage'
import { createScan } from '../rig/canaryScan'
import { subdivideCanary } from '../rig/subdivideCanary'
import { DAVID_CROWN } from './DavidStage'

const RIGGED_CANARY_URL = `${process.env.PUBLIC_URL || ''}/static/canary-rigged.glb`

// Beak-to-tail world lengths: matches canary.glb (1.736) in 3D, sculptural canary on David's head (0.29).
const CANARY_3D_LENGTH = 1.736
const CANARY_3D_ORIGIN = new THREE.Vector3(0, -0.128, 0.004)
const CANARY_PERCH_LENGTH = 0.29
const CANARY_PERCH_YAW = 0.95

const UP = new THREE.Vector3(0, 1, 0)
const AXIS_X = new THREE.Vector3(1, 0, 0)
const AXIS_Z = new THREE.Vector3(0, 0, 1)

function clamp01(value) {
  return Math.max(0, Math.min(1, value))
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function buildRigRuntime(gltf, gl) {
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
  const unitScale = 1 / Math.max(size.z, 0.001)
  fitted.scale.setScalar(unitScale)
  hero.add(fitted)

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
    const midX = (footWorldA.x + footWorldB.x) * 0.5
    const midZ = (footWorldA.z + footWorldB.z) * 0.5
    const lowY = Math.min(footWorldA.y, footWorldB.y)
    hero.position.x += target.x - midX
    hero.position.y += target.y - lowY
    hero.position.z += target.z - midZ
  }

  // Sweeping 3D flight arc: takeoff from 3D perch -> wide dark-void sweep -> dive into tiny
  // center circle (revealing David) -> landing flare onto top of David's head.
  const flightCurve = new THREE.CatmullRomCurve3([
    CANARY_3D_ORIGIN.clone(),
    new THREE.Vector3(0.35, 0.72, 0.55),
    new THREE.Vector3(-1.22, 1.44, 0.65),
    new THREE.Vector3(1.12, 1.56, 0.45),
    new THREE.Vector3(0.42, 1.10, 0.72),
    new THREE.Vector3(-0.04, 1.10, 0.28),
    new THREE.Vector3(-0.26, 2.13, 0.22),
    DAVID_CROWN.clone()
  ], false, 'centripetal', 0.5)

  const perchQuat = new THREE.Quaternion().setFromAxisAngle(UP, CANARY_PERCH_YAW)
  const startQuat = new THREE.Quaternion()
  const flightQuat = new THREE.Quaternion()
  const qTemp = new THREE.Quaternion()
  const pos = new THREE.Vector3()
  const tangent = new THREE.Vector3()

  return {
    hero,
    rig,
    animator,
    plumage,
    scan,
    state,
    flightCurve,
    perchQuat,
    startQuat,
    flightQuat,
    qTemp,
    pos,
    tangent,
    placeFeetAt,
    heading: 0,
    prevPhase: null,
    tookOff: false,
    glided: false,
    flappedAgain: false,
    landedAnim: false,
    touchdownFired: false,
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
  if (kind === 'landing') {
    // Starts full wireframe flash on touchdown, stutters cleanly back to solid yellow.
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

function FlyingCanary({ stageRef, reducedMotion, onReady }) {
  const gltf = useGLTF(RIGGED_CANARY_URL)
  const { gl } = useThree()
  const containerRef = useRef(null)
  const runtimeRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined
    const runtime = buildRigRuntime(gltf, gl)
    runtimeRef.current = runtime
    container.add(runtime.hero)
    runtime.hero.visible = false
    stageRef.current.triggerCanaryGlitch = (kind = 'landing') => {
      runtime.glitchKind = kind
      runtime.glitchDuration = kind === 'landing' ? 0.60 : 0.28
      runtime.glitchRemaining = runtime.glitchDuration
    }
    onReady?.(true)
    return () => {
      stageRef.current.triggerCanaryGlitch = null
      onReady?.(false)
      container.remove(runtime.hero)
      runtime.dispose()
      runtimeRef.current = null
    }
  }, [gltf, gl, stageRef, onReady])

  useFrame((_, rawDelta) => {
    const r = runtimeRef.current
    if (!r) return
    const dt = Math.min(rawDelta, 1 / 20)
    const s = stageRef.current
    r.clock += dt

    const phase = s.phase
    const visible = phase === '3d->david' || phase === 'david' || phase === 'david->2d'
    r.hero.visible = visible
    if (!visible) {
      r.prevPhase = phase
      return
    }

    // Reset choreography flags on phase entry.
    if (phase !== r.prevPhase) {
      r.prevPhase = phase
      if (phase === '3d->david') {
        r.tookOff = false
        r.glided = false
        r.flappedAgain = false
        r.landedAnim = false
        r.touchdownFired = false
        r.glitchRemaining = 0
        r.state.airborne = false
        r.state.turn = 0
        r.heading = 0
        r.animator.setBank(0)
        r.animator.request('idle')
        r.animator.freeze(0)
        r.hero.scale.setScalar(CANARY_3D_LENGTH)
        r.hero.position.copy(CANARY_3D_ORIGIN)
        r.hero.quaternion.copy(r.startQuat)
        r.scan.setScan(0.5)
        r.scan.setGlitch(0, r.clock)
      } else if (phase === 'david') {
        r.state.airborne = false
        r.state.turn = 0
        r.animator.setBank(0)
        if (r.animator.state !== 'idle') {
          r.animator.request('idle')
          r.animator.freeze(0)
        }
        r.hero.scale.setScalar(CANARY_PERCH_LENGTH)
        r.hero.quaternion.copy(r.perchQuat)
        r.placeFeetAt(DAVID_CROWN)
        r.scan.setScan(1)
        if (!reducedMotion && !r.touchdownFired) {
          // Quick wireframe -> yellow glitch right on landing!
          r.touchdownFired = true
          r.glitchKind = 'landing'
          r.glitchDuration = 0.44
          r.glitchRemaining = 0.44
        }
        r.nextGlitchAt = r.clock + 4.5 + Math.random() * 5.0
      } else if (phase === 'david->2d') {
        r.state.airborne = false
        r.state.turn = 0
        r.animator.setBank(0)
        r.glitchKind = 'periodic'
        r.glitchDuration = 0.24
        r.glitchRemaining = reducedMotion ? 0 : 0.24
      }
    }

    if (phase === '3d->david') {
      const t = s.transitionElapsed

      // 0.00 -> 0.65s: wireframe morphs seamlessly into yellow plumage.
      const scanVal = 0.5 + 0.5 * smoothstep(0.02, 0.62, t)
      r.scan.setScan(scanVal)

      // 0.45s: takeoff into flight!
      if (!r.tookOff && t >= 0.45) {
        r.tookOff = true
        r.animator.request('takeoff')
        if (r.animator._actions.takeoff) r.animator._actions.takeoff.setEffectiveTimeScale(1.0)
      }
      // Mid-flight glide beat as the bird banks toward the tiny center circle.
      if (!r.glided && t >= 2.15 && r.animator.state === 'flap') {
        if (r.animator.request('glide')) r.glided = true
      }
      if (!r.flappedAgain && t >= 2.75 && r.animator.state === 'glide') {
        if (r.animator.request('flap')) r.flappedAgain = true
      }
      // Landing flare as the bird swoops onto David's head.
      if (!r.landedAnim && t >= 3.40) {
        if (r.animator.request('land')) {
          r.landedAnim = true
          r.state.airborne = false
        }
      }

      if (r.animator.state === 'flap') {
        r.animator.setFlapRate(1.85)
      }

      r.animator.update(dt)

      if (t < 0.72) {
        // Seated on 3D perch while transforming to yellow & crouching for takeoff.
        r.hero.scale.setScalar(CANARY_3D_LENGTH)
        r.hero.position.copy(CANARY_3D_ORIGIN)
        r.hero.quaternion.copy(r.startQuat)
      } else {
        // Flight progress from liftoff (0.72s) to touchdown on David's head (4.05s).
        const flightU = clamp01((t - 0.72) / (4.05 - 0.72))
        // Smooth ease-in-out with gentle deceleration into the landing flare.
        const curveT = flightU < 0.82
          ? smoothstep(0, 1, flightU / 0.82) * 0.86
          : 0.86 + smoothstep(0, 1, (flightU - 0.82) / 0.18) * 0.14

        r.flightCurve.getPoint(curveT, r.pos)
        r.flightCurve.getTangent(curveT, r.tangent)

        // Shrink quickly on takeoff so the full flapping bird sweeps gracefully across the dark sky,
        // then settles down to David's sculptural crown scale as it dives through the center circle.
        const earlyShrink = smoothstep(0.0, 0.34, flightU)
        const approachShrink = smoothstep(0.45, 0.90, flightU)
        const midScale = 0.54
        const scaleA = Math.exp(
          Math.log(CANARY_3D_LENGTH) + (Math.log(midScale) - Math.log(CANARY_3D_LENGTH)) * earlyShrink
        )
        const scale = Math.exp(
          Math.log(scaleA) + (Math.log(CANARY_PERCH_LENGTH) - Math.log(scaleA)) * approachShrink
        )
        r.hero.scale.setScalar(scale)

        const heading = Math.atan2(r.tangent.x, r.tangent.z)
        const rawTurn = Math.atan2(Math.sin(heading - r.heading), Math.cos(heading - r.heading)) / Math.max(dt, 1 / 120)
        r.state.turn += (rawTurn - r.state.turn) * (1 - Math.exp(-dt * 8))
        r.heading = heading

        const horiz = Math.hypot(r.tangent.x, r.tangent.z)
        const pitch = -Math.atan2(r.tangent.y, Math.max(horiz, 0.001))
        const flare = smoothstep(0.76, 0.96, flightU)
        const bank = Math.max(-0.55, Math.min(0.55, -r.state.turn * 0.45)) * (1 - flare)

        r.flightQuat.setFromAxisAngle(UP, heading)
        r.qTemp.setFromAxisAngle(AXIS_X, Math.max(-0.55, Math.min(0.55, pitch)) * (1 - flare))
        r.flightQuat.multiply(r.qTemp)
        r.qTemp.setFromAxisAngle(AXIS_Z, bank)
        r.flightQuat.multiply(r.qTemp)

        r.animator.setBank(Math.max(-0.7, Math.min(0.7, -r.state.turn * 0.55)) * (1 - flare))

        // Blend smoothly into the perched crown orientation on final approach.
        const settleQuat = smoothstep(0.84, 1.0, flightU)
        r.hero.quaternion.copy(r.flightQuat).slerp(r.perchQuat, settleQuat)
        r.hero.position.copy(r.pos)

        // Snap feet accurately to David's crown during final touchdown.
        const touchBlend = smoothstep(0.90, 1.0, flightU)
        if (touchBlend > 0) {
          const prevPos = r.pos.clone()
          r.placeFeetAt(DAVID_CROWN)
          r.hero.position.lerpVectors(prevPos, r.hero.position, touchBlend)
        }
      }

      // Trigger the quick wireframe -> yellow landing glitch right as feet touch down (3.92s).
      if (t >= 3.92 && !r.touchdownFired) {
        r.touchdownFired = true
        if (!reducedMotion) {
          r.glitchKind = 'landing'
          r.glitchDuration = 0.60
          r.glitchRemaining = 0.60
        }
      }
    } else if (phase === 'david') {
      // Idle animation: perched on David's head, breathing and moving its head around!
      r.animator.update(dt)
      r.hero.scale.setScalar(CANARY_PERCH_LENGTH)
      r.hero.quaternion.copy(r.perchQuat)
      r.placeFeetAt(DAVID_CROWN)
      r.scan.setScan(1)

      if (!reducedMotion && r.glitchRemaining <= 0 && r.clock >= r.nextGlitchAt) {
        r.glitchKind = 'periodic'
        r.glitchDuration = 0.18 + Math.random() * 0.14
        r.glitchRemaining = r.glitchDuration
        r.nextGlitchAt = r.clock + 5.0 + Math.random() * 6.0
      }
    } else if (phase === 'david->2d') {
      const t = s.transitionElapsed
      const u = clamp01(t / 1.15)
      r.animator.update(dt)
      // Scan yellow back toward wireframe/white as the iris closes, then hide once 2D takes over.
      r.scan.setScan(1 - smoothstep(0.05, 0.55, u))
      if (u > 0.6) r.hero.visible = false
    }

    // Drive glitch shader uniform.
    if (r.glitchRemaining > 0) {
      const elapsed = r.glitchDuration - r.glitchRemaining
      const strength = evalGlitchEnvelope(elapsed, r.glitchDuration, r.glitchKind)
      r.scan.setGlitch(strength, r.clock)
      r.glitchRemaining = Math.max(0, r.glitchRemaining - dt)
      if (r.glitchRemaining === 0) r.scan.setGlitch(0, r.clock)
    } else {
      r.scan.setGlitch(0, r.clock)
    }
  })

  return <group ref={containerRef} />
}

export { CANARY_3D_LENGTH, CANARY_3D_ORIGIN, FlyingCanary, RIGGED_CANARY_URL }
