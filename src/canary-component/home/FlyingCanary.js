// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useGLTF } from '@react-three/drei'
import { useFrame, useLoader, useThree } from '@react-three/fiber'
import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { CanaryAnimator, clipsWithExtras } from '../rig/canaryAnimator'
import { createBlink } from '../rig/canaryBlink'
import { createLegMotion } from '../rig/canaryLegs'
import { createPlumage } from '../rig/canaryPlumage'
import { createScan, scanPars } from '../rig/canaryScan'
import { subdivideCanary } from '../rig/subdivideCanary'
import { nextStep, settleMove } from '../canaryMoves'
import { DAVID_CROWN } from './DavidStage'
import { FLIGHT, homeTrack } from './davidFlight'
import { CANARY_SCALE, CANARY_URL } from './PolygonalCanary'
import { REFLECTION_LAYER } from './StageLook'

const RIGGED_CANARY_URL = `${process.env.PUBLIC_URL || ''}/static/canary-rigged.glb`
const DOWN_TEXTURE_URL = `${process.env.PUBLIC_URL || ''}/static/canary-down.webp`

// On David the bird keeps real proportions: a domestic canary is about 13 cm beak to tail, an
// adult head about 23.5 cm chin to crown, and David's head runs from y 1.735 to 2.0 in david.glb.
const CANARY_CM = 13
const HEAD_CM = 23.5
const DAVID_HEAD_HEIGHT = 2.0 - 1.735
const CANARY_PERCH_LENGTH = (DAVID_HEAD_HEIGHT * CANARY_CM) / HEAD_CM
const CANARY_PERCH_YAW = 0.95
const HOP_ARC = CANARY_PERCH_LENGTH * 0.45
const OUTBOUND_YAW = Math.atan2(DAVID_CROWN.x, DAVID_CROWN.z)

const UP = new THREE.Vector3(0, 1, 0)
const AXIS_X = new THREE.Vector3(1, 0, 0)
const AXIS_Z = new THREE.Vector3(0, 0, 1)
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
    const { count } = mesh.geometry.drawRange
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

// Both clips hide one set a key before showing the other. Keep the handoff
// centred on the marker so the tail still switches halfway through the fold.
function easeWingCrossover(clip) {
  const opening = clip.name === 'takeoff'
  const { crossover, touchdown } = clip.userData
  const halfWidth = opening ? 0.1 : crossover - touchdown
  const humerus = clip.tracks.find(track => track.name === 'wing_left_humerus.scale')
  clip.tracks = clip.tracks.map(track => {
    const folded = track.name.startsWith('legacy_wing_')
    if (!track.name.endsWith('.scale') || !(folded || /^wing_(left|right)_(humerus|scapula)\./.test(track.name))) return track
    const scapula = track.name.endsWith('_scapula.scale')
    const curve = track.clone()
    for (let i = 0; i < curve.times.length; i++) {
      const amount = smoothstep(crossover - halfWidth, crossover + halfWidth, curve.times[i])
      const scale = lerp(0.001, 1, opening === folded ? 1 - amount : amount)
      const offset = i * 3
      if (scapula) {
        // The shoulder keys bake the humerus visibility into three distinct stretch axes.
        const ratio = scale / humerus.values[offset]
        for (let axis = 0; axis < 3; axis++) curve.values[offset + axis] *= ratio
      } else {
        curve.values.fill(scale, offset, offset + 3)
      }
    }
    return curve
  })
}

function buildRigRuntime(gltf, gl, staticGeometry, downTexture) {
  const mobile = window.matchMedia?.('(pointer: coarse)').matches
    && Math.min(window.screen.width, window.screen.height) < 768
  const scanQuality = gl.capabilities.maxTextureSize < 4096 || mobile ? 'low' : 'high'

  const hero = new THREE.Group()
  const fitted = new THREE.Group()
  const resources = []
  const skeletons = new Set()
  const meshes = []

  const rig = clone(gltf.scene)
  // clipsWithExtras writes metadata, so give it local clips sharing the untouched tracks.
  const clips = clipsWithExtras({
    parser: gltf.parser,
    animations: gltf.animations.map(source => {
      const clip = new THREE.AnimationClip(source.name, source.duration, source.tracks, source.blendMode)
      clip.userData = { ...source.userData }
      return clip
    })
  })
  for (const clip of clips) {
    if (clip.name === 'takeoff' || clip.name === 'land') easeWingCrossover(clip)
  }
  const animator = new CanaryAnimator(rig, clips, { initial: 'idle', cruise: false })
  animator.freeze(0)
  rig.updateMatrixWorld(true)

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
  const uMaxDpr = { value: 0 }

  rig.traverse((object) => {
    if (!object.isMesh) return
    object.frustumCulled = false
    object.castShadow = true
    object.layers.enable(REFLECTION_LAYER)
    object.renderOrder = 10
    if (object.skeleton) skeletons.add(object.skeleton)
    if (object.isSkinnedMesh) {
      object.geometry = subdivideCanary(object, staticGeometry)
      resources.push(object.geometry)
    }
    meshes.push(object)
  })

  // Both material tiers share the rig so a preset change needs only a material swap.
  const plumage = createPlumage(resources, meshes, {
    downTexture,
    surfaceFill,
    uMaxDpr,
    uScan,
    uGlitch,
    uGlitchTime
  })
  const scan = createScan(resources, meshes, {
    uMaxDpr,
    uScan,
    uGlitch,
    uGlitchTime,
    quality: scanQuality
  })
  meshes.forEach((mesh) => {
    mesh.material = plumage.material
  })
  // The resting wire is the discovery front parked between its two sweeps.
  const surfaces = {
    realistic: plumage.material,
    wireframe: scan.wires[0].material,
    solid: new THREE.MeshStandardMaterial({
      color: '#d9dee8', metalness: 0.35, roughness: 0.42, flatShading: true,
      transparent: true, alphaTest: 0.001
    })
  }
  surfaces.solid.onBeforeCompile = shader => {
    shader.uniforms.uScan = uScan
    shader.vertexShader = `attribute float scanArrival; varying float vScanArrival;\n` +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvScanArrival = scanArrival;')
    shader.fragmentShader = scanPars + shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      diffuseColor.a *= plumageReveal(plumageFillDistance());
    `)
  }
  resources.push(surfaces.solid)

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
  hero.updateMatrixWorld(true)
  const sampleRigNode = bindNodes(meshes)

  const feet = ['leg_left_foot_end', 'leg_right_foot_end'].map((name) => rig.getObjectByName(name))
  const footWorldA = new THREE.Vector3()
  const footWorldB = new THREE.Vector3()
  const floorPose = { feet: [footWorldA, footWorldB], moving: false, revealing: false, touchdown: 0 }
  animator.on('touchdown', () => { floorPose.touchdown += 1 })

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

  // Aim the airborne root at the contact pose, not the toes swinging out in front of it.
  const waterTarget = new THREE.Vector3()
  const footprint = feetCenter(new THREE.Vector2())
  waterTarget.set(footprint.x, Math.min(footWorldA.y, footWorldB.y), footprint.y)
  animator._go('land', { fade: 0 })
  animator.freeze(animator._clips.land.userData.touchdown)
  placeFeetAt(waterTarget)
  const landingRoot = hero.position.clone()
  hero.position.set(0, 0, 0)
  animator._go('idle', { fade: 0 })
  animator.freeze(0)
  hero.updateMatrixWorld(true)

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
    flightWing: rig.getObjectByName('wing_left_humerus'),
    fanOpen: false,
    surfaces,
    fullPlumage: plumage.material,
    lowPlumage: plumage.material.userData.reflectionMaterial,
    contours: plumage.contours,
    detail: plumage.uniforms.uPlumageDetail,
    blink: createBlink(),
    uBlink: plumage.uniforms.uBlink,
    uMaxDpr,
    uScan,
    uGlitch,
    surface: 'realistic',
    showcase: false,
    // The view settings' move, and the move the bird is heading for once one-shots settle.
    move: null,
    goal: 'none',
    showcaseReveal: 0,
    showcaseLift: 0,
    scan,
    state,
    placeFeetAt,
    waterTarget,
    landingRoot,
    feetCenter,
    feet,
    floorPose,
    perch,
    setPerch,
    perchYaw: CANARY_PERCH_YAW,
    transitionId: -1,
    hop: null,
    glitchRemaining: 0,
    clock: 0,
    dispose: () => {
      animator.dispose()
      scan.dispose()
      skeletons.forEach((skeleton) => skeleton.dispose())
      resources.forEach((resource) => resource.dispose())
    }
  }
}

const GLITCH_DURATION = 0.6

// Brand-book glitch strength (0..1) over a burst: a full wireframe flash that stutters cleanly
// back to solid yellow.
function evalGlitchEnvelope(elapsed) {
  const u = elapsed / GLITCH_DURATION
  if (u < 0 || u >= 1) return 0
  if (u < 0.22) return 0.98
  if (u < 0.34) return 0.15
  if (u < 0.56) return 0.92
  if (u < 0.68) return 0.08
  if (u < 0.84) return 0.65
  return 0
}

const endRel = new THREE.Vector3()
const pathPosition = new THREE.Vector3()
const qTemp = new THREE.Quaternion()
const feetPos = new THREE.Vector3()
const hopTarget = new THREE.Vector3()
const hitCenter = new THREE.Vector3()
const hitEdge = new THREE.Vector3()

function homeHeading(p) {
  homeTrack(p, DAVID_CROWN, pathPosition, endRel)
  return Math.atan2(endRel.x, endRel.z)
}

function orientFlight(r, yaw, pitch, bank, turn) {
  r.hero.quaternion.setFromAxisAngle(UP, yaw + Math.PI * turn)
    .multiply(qTemp.setFromAxisAngle(AXIS_X, pitch))
    .multiply(qTemp.setFromAxisAngle(AXIS_Z, bank * 0.76))
  r.state.turn = -bank * 2
  r.animator.setBank(bank)
}

function flyHome(r, transition) {
  const elapsed = FLIGHT.duration - transition.time
  const p = clamp01((elapsed - FLIGHT.returnLift) / (FLIGHT.returnTouch - FLIGHT.returnLift))
  const grow = smoothstep(0.11, 0.91, p)
  const rise = smoothstep(0, 0.23, p)
  const glide = smoothstep(0.36, 1, p)
  const level = smoothstep(0.2, 0.5, p)
  const descent = smoothstep(0.36, 0.69, p) * (1 - smoothstep(0.69, 0.92, p))
  const flare = Math.sin(Math.PI * smoothstep(0.76, 1, p))
  const settle = Math.sin(Math.PI * smoothstep(0, 0.32, elapsed - FLIGHT.returnTouch))
  const bank = 0.48 * smoothstep(0.43, 0.68, p) * (1 - smoothstep(0.68, 0.85, p))
  const yaw = lerp(transition.launchYaw, homeHeading(p), smoothstep(0, 0.18, p))
  // Take the weight with a small nod around the planted feet, not a vertical bounce.
  const pitch = -0.39 * rise * (1 - level) + 0.27 * descent - 0.11 * flare + 0.035 * settle
  orientFlight(r, yaw, pitch, bank, transition.turn)

  r.hero.scale.setScalar(lerp(CANARY_PERCH_LENGTH, r.length3d, grow))
  pathPosition.y = transition.cameraTarget.y + 0.29 * rise * (1 - glide)
  endRel.subVectors(r.perch.pos, DAVID_CROWN)
  r.hero.position.copy(pathPosition).addScaledVector(endRel, 1 - rise)
}

function flyOut(r, transition, camera) {
  const t = transition.time
  if (t <= FLIGHT.lift) {
    placeAtStatic(r, transition.launchLift * (1 - smoothstep(0, FLIGHT.lift, t)))
    return
  }
  const p = clamp01((t - FLIGHT.lift) / (FLIGHT.touch - FLIGHT.lift))
  const lift = smoothstep(0, 0.34, p)
  const approach = smoothstep(0.56, 0.88, p)
  // Lead the lateral drift with a left bank, then roll level over the crown.
  const bank = -0.38 * smoothstep(0.08, 0.29, p) * (1 - smoothstep(0.29, 0.48, p))
    + 0.16 * smoothstep(0.48, 0.56, p) * (1 - smoothstep(0.56, 0.72, p))
  r.hero.scale.setScalar(lerp(r.length3d, CANARY_PERCH_LENGTH, smoothstep(0, 0.7, p)))

  // Bank across the moving frame, then leave the camera pivot and descend
  // vertically onto the curls. Never project a crown behind the launch camera.
  const align = smoothstep(0.61, 0.82, p)
  const arc = smoothstep(0, 0.28, p) * (1 - align)
  const left = -0.34 * Math.min(1, camera.aspect) * arc
  pathPosition.set(left, 0.38 * arc, 0.48 * arc)
    .applyQuaternion(camera.quaternion).add(transition.cameraTarget)
    .addScaledVector(transition.from.target, lift - 1)
  const clearance = CANARY_PERCH_LENGTH * 0.85 * (1 - smoothstep(0.78, 1, p))
  r.hero.position.lerpVectors(pathPosition, r.perch.pos, align)
  r.hero.position.y += clearance * align
  const yaw = OUTBOUND_YAW * lift + 0.62 * bank
  const pitch = -0.29 * smoothstep(0, 0.18, p) + 0.36 * smoothstep(0.23, 0.6, p)
    - 0.29 * smoothstep(0.63, 0.79, p) + 0.22 * smoothstep(0.79, 0.96, p)
  orientFlight(r, lerp(yaw, r.perchYaw, approach), pitch, bank, transition.turn)
}

function applySurface(r, surface) {
  if (r.surface === surface) return
  r.surface = surface
  r.meshes.forEach((mesh) => {
    mesh.material = r.surfaces[surface]
  })
}

// Signed coverage keeps the same wire pass at zero in both directions.
const COVERAGE = { wireframe: 0, realistic: 1, solid: -1 }

function setCoverage(r, amount) {
  r.showcaseReveal = amount
  applySurface(r, amount === 0 ? 'wireframe' : amount > 0 ? 'realistic' : 'solid')
  r.scan.setScan(0.5 + 0.5 * smoothstep(0, 1, Math.abs(amount)))
}

const cameraBack = new THREE.Vector3()
const toCamera = new THREE.Vector3()

function updatePlumage(r, camera, gl, degraded) {
  const { hero, contours, detail } = r
  // Follow the authored wing crossover, including reversed and aborted flights.
  const fanOpen = r.flightWing.scale.x > 0.5
  if (fanOpen !== r.fanOpen) {
    r.fanOpen = fanOpen
    for (const { geometry } of r.meshes) {
      const range = fanOpen ? geometry.userData.flightRange : geometry.userData.restRange
      geometry.setDrawRange(range.start, range.count)
    }
  }
  const material = degraded ? r.lowPlumage : r.fullPlumage
  if (r.surfaces.realistic !== material) {
    r.surfaces.realistic = material
    if (r.surface === 'realistic') {
      for (let i = 0; i < r.meshes.length; i += 1) r.meshes[i].material = material
    }
  }
  let showContours = false
  if (hero.visible && r.surface === 'realistic' && r.uScan.value > 0.5) {
    // fitted is one bird length long. Project that span parallel to the image plane
    // so turning head-on doesn't switch off detail. Camera matrices can lag lookAt.
    cameraBack.copy(AXIS_Z).applyQuaternion(camera.quaternion)
    const depth = toCamera.subVectors(camera.position, hero.position).dot(cameraBack)
    const pixels = hero.scale.x * camera.projectionMatrix.elements[5] * gl.domElement.height
      / (2 * Math.max(camera.near, depth))
    detail.value = smoothstep(96, 420, pixels)
    showContours = !degraded && detail.value > 0 && r.uGlitch.value < 0.9
  }
  for (let i = 0; i < contours.length; i += 1) contours[i].visible = showContours
}

// The rig at the static bird's exact transform: idle frame 0 covers canary.glb, every clip plays
// at that one size.
function placeAtStatic(r, lift = 0) {
  r.hero.scale.setScalar(r.length3d)
  r.hero.quaternion.identity()
  r.hero.position.set(0, lift, 0)
}

// The paper shader owns the first sweep. Its holes expose the discovery wire
// on the chosen surface, then the second sweep uncovers the lit mesh beneath.
function runShowcase(r, look, dt, reducedMotion, transition = null) {
  const { animator } = r
  if (!r.showcase) {
    r.showcase = true
    r.move = null
    r.hop = null
    r.scan.setGlitch(0, r.clock)
    r.surfaces.wireframe.opacity = 1
  }

  const u = transition ? clamp01(transition.time / 1.85) : 1
  const target = COVERAGE[look.surface]
  const sweep = clamp01((u - 0.43) / 0.54)
  const previous = r.showcaseReveal
  let coverage = target
  if (transition && sweep === 0) {
    coverage = 0
  } else if (transition && transition.dir < 0) {
    // Retract the material actually on screen, even halfway through a change of finish.
    const lastSweep = transition.lastSweep ?? 1
    coverage = previous * (sweep / lastSweep)
  } else if (!reducedMotion) {
    const stepSize = dt / (transition ? 1.85 * 0.54 : SHOWCASE_REVEAL)
    coverage = THREE.MathUtils.clamp(target * sweep, previous - stepSize, previous + stepSize)
  }
  if (transition) transition.lastSweep = sweep
  setCoverage(r, coverage)

  const move = transition && (transition.dir < 0 || u < 0.62) ? 'none' : look.animation
  if (move !== r.move) {
    r.move = move
    r.goal = move
    animator.setBank(move === 'bank_left' ? -1 : move === 'bank_right' ? 1 : 0)
  }
  if (transition && u < 0.62 && animator.state !== 'idle') {
    // A hop or takeoff can outlast the return sweep. Blend out before the paper overlaps.
    const remaining = (u - 0.49) * 1.85
    if (remaining <= 0) {
      if (animator._fade) animator.freeze(0)
      animator._go('idle', { fade: 0 })
    } else if (!animator._fade) animator._go('idle', { fade: remaining * 0.65 })
  }
  const step = nextStep(animator.state, r.goal)
  if (step) animator.request(step)

  const airborne = AIRBORNE.includes(animator.state)
  r.state.airborne = airborne
  r.state.turn = 0
  const still = r.goal === 'none' && animator.state === 'idle'
  if (still && transition && u > 0.49) {
    // Let the landing crossfade finish, then ease a playing idle back to its bind frame.
    if (animator._fade) animator.update(dt)
    else animator.freeze(animator._action.time * clamp01(1 - dt / ((u - 0.49) * 1.85)))
  } else if (still) animator.freeze(0)
  else animator.update(dt)

  r.showcaseLift = THREE.MathUtils.damp(r.showcaseLift, airborne ? SHOWCASE_HOVER : 0, 4, dt)
  if (transition) r.showcaseLift = Math.min(r.showcaseLift, SHOWCASE_HOVER * smoothstep(0.49, 0.85, u))
  r.hero.visible = true
  placeAtStatic(r, r.showcaseLift)
  r.hero.updateMatrixWorld(true)

  const { floorPose } = r
  const moving = !still || r.showcaseLift > 0.0001
  floorPose.revealing = coverage !== target
  if (moving || floorPose.moving) {
    floorPose.feet[0].setFromMatrixPosition(r.feet[0].matrixWorld)
    floorPose.feet[1].setFromMatrixPosition(r.feet[1].matrixWorld)
  }
  floorPose.moving = moving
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
}

function FlyingCanary({ stageRef, reducedMotion, onReady, onAnimationsChange, onAnimationStateChange }) {
  const gltf = useGLTF(RIGGED_CANARY_URL, false)
  const downTexture = useLoader(THREE.TextureLoader, DOWN_TEXTURE_URL)
  const { nodes: staticNodes } = useGLTF(CANARY_URL, false)
  const { gl, camera } = useThree()
  const containerRef = useRef(null)
  const runtimeRef = useRef(null)
  const reducedRef = useRef(reducedMotion)
  reducedRef.current = reducedMotion

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined
    const stage = stageRef.current
    if (downTexture.wrapS !== THREE.RepeatWrapping || downTexture.wrapT !== THREE.RepeatWrapping) {
      downTexture.wrapS = downTexture.wrapT = THREE.RepeatWrapping
      downTexture.needsUpdate = true
    }
    gl.initTexture(downTexture)
    const runtime = buildRigRuntime(gltf, gl, staticNodes.canary.geometry, downTexture)
    stage.sampleRigNode = runtime.sampleRigNode
    stage.floorPose = runtime.floorPose
    runtimeRef.current = runtime
    container.add(runtime.hero)
    runtime.hero.visible = false

    // The view settings' "Glitch" control, on the perched bird.
    stage.triggerCanaryGlitch = () => {
      runtime.glitchRemaining = GLITCH_DURATION
    }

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

    // Tap or click: hop and turn on the crown.
    stage.pokeCanary = () => {
      if (reducedRef.current || stage.phase !== 'david' || runtime.hop) return
      if (runtime.animator.state === 'idle' && runtime.animator.request('hop')) {
        const turn = (0.5 + Math.random() * 0.9) * (Math.random() < 0.5 ? -1 : 1)
        runtime.hop = { fromYaw: runtime.perchYaw, toYaw: runtime.perchYaw + turn }
      }
    }

    // A one-shot the view settings asked for is done once the bird reaches its exit.
    const offState = runtime.animator.on('state', (next) => {
      runtime.goal = settleMove(runtime.goal, next)
      onAnimationStateChange?.(next)
    })

    onReady?.(true, runtime)
    onAnimationsChange?.(runtime.animations)
    onAnimationStateChange?.(runtime.animator.state)
    return () => {
      offState()
      stage.rigShowcase = false
      stage.blinkActive = false
      stage.blinkAt = Infinity
      stage.sampleRigNode = null
      stage.floorPose = null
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

  useFrame(({ clock }, rawDelta) => {
    const r = runtimeRef.current
    if (!r) return
    const dt = Math.min(rawDelta, 1 / 20)
    const s = stageRef.current
    r.uMaxDpr.value = s.look.quality === 'max' ? gl.getPixelRatio() : 0
    r.scan.setWireStyle(s.look.wireStyle, s.look.floor === 'water' ? s.waterMirror : null)
    const transition = s.transition
    r.clock += dt

    const phase = s.phase
    const eyesVisible = phase === 'david' || !!transition ||
      (phase === '3d' && (s.look.surface === 'realistic' || r.showcaseReveal > 0))
    const blinking = eyesVisible && !reducedRef.current && !s.paused
    const wasClosed = r.uBlink.value > 0
    r.uBlink.value = blinking ? r.blink.update(clock.elapsedTime, r.animator.state) : 0
    // Refresh the reflection once more when the lids reopen.
    s.blinkActive = eyesVisible && (wasClosed || (blinking && r.blink.active))
    s.blinkAt = blinking ? r.blink.nextAt : Infinity
    s.rigShowcase = phase === '3d' && !transition
    if (s.rigShowcase) {
      // The floor centres on the bird's rest pose, so it holds still while the bird moves.
      const entering = !r.showcase
      runShowcase(r, s.look, dt, reducedRef.current)
      if (entering) trackFeet(r, s)
      return updatePlumage(r, camera, gl, s.degraded)
    }
    if (transition?.key === '2d->3d') {
      const entering = !r.showcase
      runShowcase(r, s.look, dt, reducedRef.current, transition)
      r.hero.visible = s.wireOpacity > 0.005
      r.surfaces.wireframe.opacity = s.wireOpacity
      s.rigShowcase = s.node3dBlend === 1
      if (entering) trackFeet(r, s)
      return updatePlumage(r, camera, gl, s.degraded)
    }
    if (r.showcase) endShowcase(r)
    const visible = phase === '3d->david' || phase === 'david'
    r.hero.visible = visible
    if (!visible) return updatePlumage(r, camera, gl, s.degraded)

    const previousTouchdown = r.floorPose.touchdown
    if (phase === '3d->david') {
      const { time: t, dir, returnFlight } = transition
      const { animator, floorPose } = r
      const waterTime = returnFlight ? FLIGHT.duration - FLIGHT.returnTouch : FLIGHT.lift
      const crownTime = returnFlight ? FLIGHT.duration - FLIGHT.returnLift : FLIGHT.touch
      if (transition.id !== r.transitionId) {
        r.transitionId = transition.id
        transition.launchLift = r.hero.position.y
        transition.initialCoverage = r.showcaseReveal
        transition.previousTime = returnFlight ? FLIGHT.duration : 0
        transition.turn = 0
        if (returnFlight) {
          if (r.hop) {
            endRel.copy(AXIS_Z).applyQuaternion(r.hero.quaternion)
            r.perchYaw = Math.atan2(endRel.x, endRel.z)
          }
          s.feet ??= new THREE.Vector2()
          s.feet.set(r.waterTarget.x, r.waterTarget.z)
          // Choose the short turn once, even if a hop left the bird facing away.
          const heading = homeHeading(0)
          const delta = r.perchYaw - heading
          transition.launchYaw = heading + Math.atan2(Math.sin(delta), Math.cos(delta))
        } else {
          r.perchYaw = CANARY_PERCH_YAW
        }
        r.hop = null
        r.state.airborne = false
        r.state.turn = 0
        if (animator._fade) animator.freeze(animator._action.time)
        if (animator.state !== 'idle') animator._go('idle', { fade: 0.26 })
        r.setPerch(r.perchYaw)
      }

      const fill = smoothstep(0.12, returnFlight ? 1.48 : 0.56, t)
      const ground = returnFlight ? COVERAGE[s.look.surface] : transition.initialCoverage
      setCoverage(r, lerp(ground, 1, fill))

      const untilMove = dir > 0 ? waterTime - t : t - crownTime
      const untilLanding = dir > 0 ? crownTime - t : t - waterTime
      const state = animator.state
      const elapsed = returnFlight ? FLIGHT.duration - t : t
      const { liftoff } = animator._clips.takeoff.userData
      const { touchdown } = animator._clips.land.userData
      const glide = returnFlight ? elapsed > 1.86 && elapsed < 3.12 : t > 2.06 && t < 3.04
      // Reconsider the current heading after a fade rather than queuing a stale destination.
      if (!animator._fade) {
        if (state === 'idle' && untilMove <= liftoff && untilMove >= -dt) {
          animator.request('takeoff')
          transition.clipDir = dir
        } else if (AIRBORNE.includes(state) && untilLanding <= touchdown) {
          animator.request('land')
          transition.clipDir = dir
        } else if (state === 'flap' && glide && !animator._pending) {
          animator.request('glide')
        } else if (!glide && (state === 'glide' || animator._pending)) {
          animator.request('flap')
        }
      }

      // Pin one-shots to their original contact, even when a frame straddles a marker.
      // Retrace an interrupted push or fold instead of launching again in mid-air.
      let clipDt = dt
      const takingOff = animator.state === 'takeoff'
      if (takingOff || animator.state === 'land') {
        const action = animator._action
        const backwards = transition.clipDir !== dir
        const at = takingOff
          ? liftoff + (backwards ? untilLanding : -untilMove)
          : touchdown + (backwards ? untilMove : -untilLanding)
        if (backwards || at <= 0) {
          action.timeScale = 0
          action.time = Math.max(0, at)
          if (backwards && !animator._fade) {
            if (takingOff && at <= 0) animator._go('idle', { fade: 0.12 })
            else if (!takingOff && at <= 0.25) animator.request('flap')
          }
        } else {
          clipDt = Math.min(dt, at)
          action.timeScale = 1
          action.time = at - clipDt
        }
      }
      r.state.airborne = AIRBORNE.includes(animator.state) ||
        (takingOff && t > waterTime && t < crownTime)

      // One cadence per crossing. Ease off into the glide, then gather speed for the flare.
      transition.beatRate ??= 1.7 + Math.random() * 0.16
      if (animator.state === 'flap' || animator.state === 'takeoff') {
        const drive = 1 - smoothstep(0.5, 1.12, -untilMove)
        const flare = 1 - smoothstep(touchdown, touchdown + 0.62, untilLanding)
        const rate = lerp(1.3, transition.beatRate, drive + 0.8 * flare)
        animator.setFlapRate(THREE.MathUtils.damp(animator.flapRate, rate, 10, dt))
      } else if (animator.state === 'idle' && animator.flapRate !== 1) animator.setFlapRate(1)
      // A mid-air cancellation retraces the shot, but the bird turns into
      // the new heading. Fade that extra half-turn out before either contact.
      const reversing = returnFlight ? dir > 0 : dir < 0
      const air = smoothstep(0, 0.62, Math.min(t - waterTime, crownTime - t))
      transition.turn = Math.min(air, THREE.MathUtils.damp(transition.turn, reversing ? 1 : 0, 6, dt))
      if (returnFlight) flyHome(r, transition)
      else flyOut(r, transition, camera)
      if (dir < 0 && t < 0.32 && animator.state === 'idle' && !animator._fade) {
        const previous = smoothstep(0, 0.32, transition.previousTime)
        const weight = previous > 0 ? smoothstep(0, 0.32, t) / previous : 0
        const idle = animator._action
        const duration = idle.getClip().duration
        const offset = idle.time > duration / 2 ? idle.time - duration : idle.time
        animator.freeze(offset * weight)
      } else animator.update(clipDt)

      // Anchor after the mixer and leg overrides: the current toes, not last
      // frame's toes, meet the crown or the original idle footprint.
      const crown = returnFlight
        ? smoothstep(crownTime - 0.29, crownTime, t)
        : smoothstep(crownTime - 0.6, crownTime - 0.16, t)
      const aboveWater = t - waterTime
      const approach = returnFlight ? 1 - smoothstep(0.95, 1.65, aboveWater) : 0
      if (crown > 0 || approach > 0) {
        feetPos.copy(r.hero.position)
        if (crown > 0) {
          r.placeFeetAt(DAVID_CROWN)
          // As the legs extend, correct the resting pose without erasing the descent.
          if (!returnFlight) r.hero.position.y += feetPos.y - r.perch.pos.y
          r.hero.position.lerpVectors(feetPos, r.hero.position, crown)
        } else if (aboveWater <= 0) {
          r.placeFeetAt(r.waterTarget)
        } else {
          // Leave room for the legs to extend, then carry the root to the exact
          // touchdown transform. Only grounded toes should drive the body.
          const clearance = aboveWater * (0.8 + 0.2 * aboveWater)
          r.hero.position.addScaledVector(r.landingRoot, 1 - smoothstep(0.28, 0.86, aboveWater))
          r.hero.position.y = lerp(feetPos.y, r.landingRoot.y + clearance, approach)
          // A reversal after settling launches from the takeoff pose instead.
          if (takingOff && aboveWater < 0.2) {
            feetPos.copy(r.hero.position)
            r.placeFeetAt(r.waterTarget)
            r.hero.position.y += clearance
            r.hero.position.lerp(feetPos, smoothstep(0, 0.2, aboveWater))
          }
        }
      }
      floorPose.moving = true
      floorPose.revealing = fill > 0 && fill < 1 && ground !== 1
      if (s.gridOpacity > 0) {
        r.hero.updateMatrixWorld(true)
        floorPose.feet[0].setFromMatrixPosition(r.feet[0].matrixWorld)
        floorPose.feet[1].setFromMatrixPosition(r.feet[1].matrixWorld)
      }
      // Only a crossing onto visible water counts, never a clip marker on marble.
      if (dir < 0 && transition.previousTime > waterTime && t <= waterTime && s.gridOpacity > 0) {
        floorPose.touchdown = previousTouchdown + 1
      } else floorPose.touchdown = previousTouchdown
      transition.previousTime = t
    } else if (phase === 'david') {
      // Perched on David's head with the idle clip; pokes hop, the Glitch control glitches.
      setCoverage(r, 1)
      if (reducedRef.current) {
        r.hop = null
        if (r.animator.state !== 'idle') r.animator._go('idle', { fade: 0 })
        r.animator.freeze(0)
      }
      r.state.airborne = false
      r.state.turn = 0
      r.animator.setBank(0)
      if (!reducedRef.current) r.animator.update(dt)
      r.hero.scale.setScalar(CANARY_PERCH_LENGTH)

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
      // A glitch also tears the bird sideways in steps, like dropped frames.
      if (r.glitchRemaining > 0) {
        const tick = Math.floor(r.clock * 24)
        if (tick % 3) {
          const noise = (seed) => (Math.sin(tick * seed) * 43758.5453) % 1
          r.hero.position.x += noise(12.9898) * CANARY_PERCH_LENGTH * 0.5
          r.hero.position.z += noise(78.233) * CANARY_PERCH_LENGTH * 0.5
        }
      }
    }

    if (phase !== '3d->david') r.floorPose.touchdown = previousTouchdown

    // Drive glitch shader uniform.
    if (r.glitchRemaining > 0) {
      r.scan.setGlitch(evalGlitchEnvelope(GLITCH_DURATION - r.glitchRemaining), r.clock)
      r.glitchRemaining = Math.max(0, r.glitchRemaining - dt)
      if (r.glitchRemaining === 0) r.scan.setGlitch(0, r.clock)
    } else {
      r.scan.setGlitch(0, r.clock)
    }
    updatePlumage(r, camera, gl, s.degraded)
  }, -0.5)

  return <group ref={containerRef} />
}

export { DOWN_TEXTURE_URL, FlyingCanary, RIGGED_CANARY_URL }
