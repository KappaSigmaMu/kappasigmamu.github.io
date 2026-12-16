// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { OrbitControls, useGLTF } from '@react-three/drei'
import { Canvas, events, useFrame, useThree } from '@react-three/fiber'
import { Bloom, EffectComposer, Glitch } from '@react-three/postprocessing'
import { GlitchMode, KernelSize } from 'postprocessing'
import React, { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { brandPalette, defaultConfig } from './helpers'
import { DAVID_CAMERA_TARGET, DAVID_URL, DRACO_URL, DavidStage, LEAF_URL } from './home/DavidStage'
import { FLIGHT, flightCamera } from './home/davidFlight'
import { FlyingCanary, RIGGED_CANARY_URL } from './home/FlyingCanary'
import { CANARY_FLOOR_Y, CANARY_URL, CanaryNodes, PolygonalCanary } from './home/PolygonalCanary'
import { DAVID_LIGHT_GAINS, HaloFloor, MoodLights, NoirLights } from './home/StageLook'

// Each step plays forwards to go 2D -> 3D -> David -> 2D; 3D -> 2D and David -> 3D rewind it.
const STEPS = {
  '2d->3d': { from: '2d', to: '3d', duration: 1.85 },
  '3d->david': { from: '3d', to: 'david', duration: FLIGHT.duration },
  'david->2d': { from: 'david', to: '2d', duration: 1.35 }
}

const FOV_2D = 14
const FOV_3D = 35
const FOV_DAVID = 30
const NEAR = 0.1
const FLIGHT_NEAR = 0.01
const TARGET_2D = new THREE.Vector3(0, 0.40, 0.004)
const FRAME_3D_PULLBACK = 1.65
const HIGH_CONFIDENCE = '#e6007a'
const HIGHLIGHT = '#01ffff'
const GLITCH_BURST_MS = 650

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

// Next step from a settled mode toward `target`, as [step, direction].
function stepToward(mode, target) {
  if (mode === '2d') return ['2d->3d', 1]
  if (mode === '3d') return target === '2d' ? ['2d->3d', -1] : ['3d->david', 1]
  return target === '3d' ? ['3d->david', -1] : ['david->2d', 1]
}

function phaseName(key, dir) {
  const { from, to } = STEPS[key]
  return dir > 0 ? key : `${to}->${from}`
}

function clonePose({ pos, target, fov }) {
  return { pos: pos.clone(), target: target.clone(), fov }
}

// Camera pose of each settled mode, for the frame below the intro.
function computeCameraFrames(aspect) {
  const safeAspect = Math.max(aspect || 1, 0.35)

  // 2D pure side profile (-X looking right so beak points screen right).
  const dist2d = Math.max(7.2, 10.6 / safeAspect)

  // 3D hero framing, pulled back so the spread wings of the flight clips stay in frame.
  const fit3d = Math.max(2.1, 2.6 / safeAspect)
  const widthLimited = fit3d - 2.1
  const dist3d = fit3d * FRAME_3D_PULLBACK
  const target3d = new THREE.Vector3(
    -0.06 + 0.02 * widthLimited,
    0.35 - 0.2 * widthLimited,
    0.16 - 0.03 * widthLimited
  )

  // David hero framing (full statue + perched canary on crown).
  const distDavid = Math.max(4.85, 2.4 / safeAspect)
  const dirDavid = new THREE.Vector3(0.85, 0.04, 4.1).normalize()

  return {
    '2d': {
      pos: new THREE.Vector3(-dist2d, TARGET_2D.y, TARGET_2D.z),
      target: TARGET_2D.clone(),
      fov: FOV_2D
    },
    '3d': {
      pos: new THREE.Vector3(
        target3d.x + 0.776 * dist3d,
        target3d.y + 0.299 * dist3d,
        target3d.z + 0.555 * dist3d
      ),
      target: target3d,
      fov: FOV_3D
    },
    david: {
      pos: DAVID_CAMERA_TARGET.clone().addScaledVector(dirDavid, distDavid),
      target: DAVID_CAMERA_TARGET.clone(),
      fov: FOV_DAVID
    }
  }
}

// Orbiting storm lights matching the existing 3D wireframe canary.
function StormLights({ config, stageRef, reducedMotion }) {
  const groupL = useRef(null)
  const groupR = useRef(null)
  const front = useRef(null)
  const lightL = useRef(null)
  const lightR = useRef(null)
  const lightF = useRef(null)

  useFrame((state) => {
    const { lights3d, look } = stageRef.current
    const mult = look.lighting === 'storm' ? lights3d * look.lightIntensity : 0
    const intensityScale = look.surface === 'wireframe' ? 16 : 3
    const t = reducedMotion ? 0.75 : state.clock.elapsedTime * 0.55
    const currentPosition = 12 + Math.sin(t * 1.7) * 2

    groupL.current.position.set(
      (Math.sin(t) / 4) * currentPosition,
      (Math.cos(t) / 4) * currentPosition,
      (Math.cos(t) / 4) * currentPosition
    )
    groupR.current.position.set(
      (Math.cos(t) / 4) * 10,
      (Math.sin(t) / 4) * 10,
      (Math.sin(t) / 4) * 10
    )
    front.current.position.set(
      (Math.sin(t) / 4) * 10,
      (Math.cos(t) / 4) * 10,
      (Math.sin(t) / 4) * 10
    )

    lightL.current.intensity = config.pointLight.intensity[0] * intensityScale * mult
    lightR.current.intensity = config.pointLight.intensity[1] * intensityScale * mult
    lightF.current.intensity = config.pointLight.intensity[2] * intensityScale * mult
  })

  return (
    <>
      <group ref={groupL}>
        <pointLight
          ref={lightL}
          color={brandPalette[config.pointLight.color[0]]}
          position={config.pointLight.position}
          distance={config.pointLight.distance}
          intensity={0}
        />
      </group>
      <group ref={groupR}>
        <pointLight
          ref={lightR}
          color={brandPalette[config.pointLight.color[1]]}
          position={config.pointLight.position}
          distance={config.pointLight.distance}
          intensity={0}
        />
      </group>
      <group ref={front}>
        <pointLight
          ref={lightF}
          color={brandPalette[config.pointLight.color[2]]}
          position={config.pointLight.position}
          distance={config.pointLight.distance}
          intensity={0}
        />
      </group>
    </>
  )
}

// Marble & plumage studio lights active during yellow canary flight and David mode.
function StudioLights({ stageRef }) {
  const hemiRef = useRef(null)
  const keyRef = useRef(null)
  const rimPinkRef = useRef(null)
  const rimCyanRef = useRef(null)
  const bounceRef = useRef(null)

  useFrame(() => {
    // David uses the chosen David lighting; 3D borrows the gallery rig for "Studio".
    const { lightsDavid, lights3d, look } = stageRef.current
    const gains = DAVID_LIGHT_GAINS[look.davidLighting]
    const fill = look.surface === 'wireframe' ? 0.36 : 0.72
    const studio = lights3d * look.lightIntensity * (look.lighting === 'studio' ? 1 : look.lighting === 'storm' ? fill : 0)
    const m = (i) => lightsDavid * gains[i] + studio
    if (hemiRef.current) hemiRef.current.intensity = 1.25 * m(0)
    if (keyRef.current) keyRef.current.intensity = 2.35 * m(1)
    if (rimPinkRef.current) rimPinkRef.current.intensity = 0.42 * m(2)
    if (rimCyanRef.current) rimCyanRef.current.intensity = 0.36 * m(3)
    if (bounceRef.current) bounceRef.current.intensity = 0.65 * m(4)
  })

  return (
    <>
      <hemisphereLight ref={hemiRef} args={['#ffffff', '#4a4347', 0]} />
      <directionalLight ref={keyRef} position={[2.5, 4.5, 5.2]} intensity={0} color="#fff7eb" />
      <directionalLight ref={rimPinkRef} position={[-4, 2, -3]} intensity={0} color={HIGH_CONFIDENCE} />
      <directionalLight ref={rimCyanRef} position={[4, 1.5, -4]} intensity={0} color={HIGHLIGHT} />
      <directionalLight ref={bounceRef} position={[-2, -2, 4]} intensity={0} color="#ffe8b8" />
    </>
  )
}

function FloatingParticles({ count, stageRef, reducedMotion }) {
  const meshRef = useRef(null)
  const positions = useMemo(() => new THREE.BufferAttribute(new Float32Array(count * 3), 3), [count])

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i += 1) {
      temp.push({
        t: Math.random() * 100,
        factor: 20 + Math.random() * 10,
        speed: 0.01 + Math.random() / 200,
        xFactor: -5 + Math.random() * 10,
        yFactor: -5 + Math.random() * 10,
        zFactor: -5 + Math.random() * 10
      })
    }
    return temp
  }, [count])

  useFrame((_, dt) => {
    const mesh = meshRef.current
    const opacity = stageRef.current.look.particles ? stageRef.current.particlesOpacity : 0
    mesh.visible = opacity > 0.005
    if (!mesh.visible) return
    mesh.material.opacity = opacity * 0.55
    if (reducedMotion && positions.version) return

    particles.forEach((particle, i) => {
      particle.t += particle.speed * dt * 15
      const { t, factor, xFactor, yFactor, zFactor } = particle
      positions.setXYZ(i,
        xFactor + Math.cos((t / 10) * factor) + (Math.sin(t) * factor) / 10,
        yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      )
    })
    positions.needsUpdate = true
  })

  return (
    <points ref={meshRef} visible={false} frustumCulled={false}>
      <bufferGeometry>
        <primitive object={positions} attach="attributes-position" />
      </bufferGeometry>
      <pointsMaterial color={brandPalette.magenta} size={2.5} transparent depthWrite={false} sizeAttenuation={false} />
    </points>
  )
}

const tempOffset = new THREE.Vector3()
const tempSpherical = new THREE.Spherical()
const startSpherical = new THREE.Spherical()
const endSpherical = new THREE.Spherical()
const lerpTarget = new THREE.Vector3()
const lerpPos = new THREE.Vector3()
const flightPose = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: FOV_3D, reveal: 0 }

function StageDirector({
  mode,
  phase,
  reducedMotion,
  stageRef,
  bleedTop,
  davidFocus,
  davidAutoRotate,
  onDavidInteract,
  onPhaseChange,
  readyFlags
}) {
  const { camera, size } = useThree()
  const controlsRef = useRef(null)
  const focusAzimuthRef = useRef(null)
  const targetRef = useRef(mode)
  const lastAspectRef = useRef(0)
  const viewHeight = Math.max(size.height - bleedTop, 1)

  const frames = useMemo(
    () => computeCameraFrames(size.width / viewHeight),
    [size.width, viewHeight]
  )

  // The canvas bleeds up behind the intro; the scene is framed in the part below it.
  useLayoutEffect(() => {
    camera.aspect = size.width / viewHeight
    if (bleedTop > 0) camera.setViewOffset(size.width, viewHeight, 0, -bleedTop, size.width, size.height)
    else camera.clearViewOffset()
  }, [camera, size.width, size.height, viewHeight, bleedTop])

  useEffect(() => {
    focusAzimuthRef.current = davidFocus
      ? Math.atan2(davidFocus.normal[0], davidFocus.normal[2])
      : null
  }, [davidFocus])

  const setNear = (near) => {
    if (camera.near === near) return
    camera.near = near
    camera.updateProjectionMatrix()
  }

  // The director owns the camera outside settled 3D and David; controls only follow the target
  // (their update() would clamp the far David approach to maxDistance).
  const placeCamera = (pos, target, fov) => {
    camera.position.copy(pos)
    if (camera.fov !== fov) {
      camera.fov = fov
      camera.updateProjectionMatrix()
    }
    camera.lookAt(target)
    if (controlsRef.current) controlsRef.current.target.copy(target)
  }

  const currentPose = () => ({
    pos: camera.position.clone(),
    target: (controlsRef.current ? controlsRef.current.target : frames['2d'].target).clone(),
    fov: camera.fov
  })

  // Start the next step toward the requested mode. Forwards it leaves from wherever the camera
  // is; rewinding, it ends there, so the step plays back exactly.
  const begin = (fromMode) => {
    const s = stageRef.current
    const [key, dir] = stepToward(fromMode, targetRef.current)
    const step = STEPS[key]
    const current = currentPose()
    s.transitionCount += 1
    s.transition = {
      id: s.transitionCount,
      key,
      dir,
      time: dir > 0 ? 0 : step.duration,
      from: dir > 0 ? current : clonePose(frames[step.from]),
      to: dir > 0 ? clonePose(frames[step.to]) : current
    }
    s.phase = key
    onPhaseChange?.(phaseName(key, dir))
  }

  const settle = (nextMode) => {
    const s = stageRef.current
    s.transition = null
    s.phase = nextMode
    setNear(NEAR)
    if (nextMode === targetRef.current) onPhaseChange?.(nextMode)
    else begin(nextMode)
  }

  const snap = (nextMode) => {
    const s = stageRef.current
    s.transition = null
    s.phase = nextMode
    setNear(NEAR)
    const pose = frames[nextMode]
    placeCamera(pose.pos, pose.target, pose.fov)
    onPhaseChange?.(nextMode)
  }

  // Frame the Canvas camera before first paint, using the same pose as a mode change.
  useLayoutEffect(() => {
    snap(mode)
    lastAspectRef.current = size.width / viewHeight
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camera])

  // A new mode either starts a step, or turns the running one around when it asks for the mode
  // that step is leaving.
  useEffect(() => {
    if (targetRef.current === mode) return
    targetRef.current = mode
    const s = stageRef.current
    if (reducedMotion) {
      snap(mode)
      return
    }
    const transition = s.transition
    if (!transition) {
      begin(s.phase)
      return
    }
    const step = STEPS[transition.key]
    if (mode === (transition.dir > 0 ? step.from : step.to)) {
      transition.dir = -transition.dir
      onPhaseChange?.(phaseName(transition.key, transition.dir))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, reducedMotion])

  // Re-frame cleanly on viewport resize while settled in 2D or 3D.
  useEffect(() => {
    const aspect = size.width / viewHeight
    if (Math.abs(aspect - lastAspectRef.current) < 0.005) return
    lastAspectRef.current = aspect
    const { phase: current } = stageRef.current
    if (current === '2d' || current === '3d') {
      const pose = frames[current]
      placeCamera(pose.pos, pose.target, pose.fov)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.width, viewHeight, frames])

  const apply2d3d = (s, transition) => {
    const { from, to } = transition
    const u = clamp01(transition.time / STEPS['2d->3d'].duration)
    const e = smoothstep(0, 1, u)

    // Orbit around the front (+Z beak) from the -X side profile to the 3D hero camera.
    startSpherical.setFromVector3(tempOffset.copy(from.pos).sub(from.target))
    endSpherical.setFromVector3(tempOffset.copy(to.pos).sub(to.target))
    let dTheta = endSpherical.theta - startSpherical.theta
    if (dTheta < -Math.PI) dTheta += Math.PI * 2
    if (dTheta > Math.PI) dTheta -= Math.PI * 2

    // Frame height eases geometrically while the lens widens, so the bird holds its size.
    const fov = from.fov + (to.fov - from.fov) * e
    const startHeight = 2 * startSpherical.radius * Math.tan((from.fov * Math.PI) / 360)
    const endHeight = 2 * endSpherical.radius * Math.tan((to.fov * Math.PI) / 360)
    const frameHeight = Math.exp(
      Math.log(Math.max(startHeight, 0.01))
      + (Math.log(Math.max(endHeight, 0.01)) - Math.log(Math.max(startHeight, 0.01))) * e
    )
    tempSpherical.set(
      frameHeight / (2 * Math.tan((fov * Math.PI) / 360)),
      startSpherical.phi + (endSpherical.phi - startSpherical.phi) * e,
      startSpherical.theta + dTheta * e
    )
    lerpTarget.lerpVectors(from.target, to.target, e)
    lerpPos.setFromSpherical(tempSpherical).add(lerpTarget)
    placeCamera(lerpPos, lerpTarget, fov)

    // White 2D polygons dissolve via the cyan/magenta scan into the 3D wireframe.
    s.polyOpacity = 1
    s.polyReveal = smoothstep(0.08, 0.84, u)
    s.wireOpacity = smoothstep(0.18, 0.65, u)
    s.node3dBlend = smoothstep(0.12, 0.82, u)
    s.nodesOpacity = 1
    s.gridOpacity = smoothstep(0.32, 0.92, u)
    s.particlesOpacity = smoothstep(0.35, 0.95, u)
    s.lights3d = smoothstep(0.2, 0.8, u)
    s.lightsDavid = 0
    s.davidReveal = 0
  }

  const apply3dDavid = (s, transition) => {
    const t = transition.time
    flightCamera(t, transition.from, transition.to, flightPose)
    setNear(FLIGHT_NEAR)
    placeCamera(flightPose.pos, flightPose.target, flightPose.fov)

    // The 3D scene is gone before the camera jumps to David's world at FLIGHT.rebase.
    const exit3d = 1 - smoothstep(0.0, 0.45, t)
    s.polyOpacity = 0
    s.polyReveal = 1
    s.wireOpacity = exit3d
    s.node3dBlend = 1
    s.nodesOpacity = 1 - smoothstep(0.0, 0.4, t)
    s.gridOpacity = 1 - smoothstep(0.05, 0.5, t)
    s.particlesOpacity = 1 - smoothstep(0.05, 0.5, t)
    s.lights3d = exit3d
    s.lightsDavid = smoothstep(0.05, 0.55, t)
    s.davidReveal = flightPose.reveal
  }

  const applyDavid2d = (s, transition) => {
    const u = clamp01(transition.time / STEPS['david->2d'].duration)

    // First half: David dissolves away. Second half: the white 2D canary scans back in.
    s.davidReveal = 1 - smoothstep(0.0, 0.52, u)
    const pose = u < 0.48 ? transition.from : transition.to
    placeCamera(pose.pos, pose.target, pose.fov)

    s.polyOpacity = smoothstep(0.50, 0.96, u)
    s.polyReveal = 1 - smoothstep(0.52, 0.96, u)
    s.wireOpacity = 0
    s.node3dBlend = 0
    s.nodesOpacity = smoothstep(0.68, 1.0, u)
    s.gridOpacity = 0
    s.particlesOpacity = 0
    s.lights3d = 0
    s.lightsDavid = 1 - smoothstep(0.35, 0.65, u)
  }

  const APPLY = { '2d->3d': apply2d3d, '3d->david': apply3dDavid, 'david->2d': applyDavid2d }

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 20)
    const s = stageRef.current
    const controls = controlsRef.current

    const transition = s.transition
    if (transition) {
      const step = STEPS[transition.key]
      // A slow network may still be fetching David or the rigged canary.
      const waiting = transition.key === '3d->david'
        && !(readyFlags.current.rig && readyFlags.current.david)
      if (!waiting) {
        transition.time = Math.max(0, Math.min(step.duration, transition.time + dt * transition.dir))
      }
      s.canaryInteractive = false
      s.davidInteractive = false
      APPLY[transition.key](s, transition)
      if (transition.dir > 0 && transition.time >= step.duration) settle(step.to)
      else if (transition.dir < 0 && transition.time <= 0) settle(step.from)
      return
    }

    if (s.phase === '2d') {
      const pose = frames['2d']
      placeCamera(pose.pos, pose.target, pose.fov)
      s.polyOpacity = 1
      s.polyReveal = 0
      s.wireOpacity = 0
      s.node3dBlend = 0
      s.nodesOpacity = 1
      s.gridOpacity = 0
      s.particlesOpacity = 0
      s.lights3d = 0
      s.lightsDavid = 0
      s.davidReveal = 0
      s.canaryInteractive = true
      s.davidInteractive = false
    } else if (s.phase === '3d') {
      s.polyOpacity = 0
      s.polyReveal = 1
      s.wireOpacity = 1
      s.node3dBlend = 1
      s.nodesOpacity = 1
      s.gridOpacity = 1
      s.particlesOpacity = 1
      s.lights3d = 1
      s.lightsDavid = 0
      s.davidReveal = 0
      s.canaryInteractive = true
      s.davidInteractive = false
    } else if (s.phase === 'david') {
      s.polyOpacity = 0
      s.polyReveal = 1
      s.wireOpacity = 0
      s.node3dBlend = 1
      s.nodesOpacity = 0
      s.gridOpacity = 0
      s.particlesOpacity = 0
      s.lights3d = 0
      s.lightsDavid = 1
      s.davidReveal = 1
      s.canaryInteractive = false
      s.davidInteractive = true

      // Smooth azimuth turn when stepping through David tattoos with arrow keys.
      if (focusAzimuthRef.current !== null && controls) {
        tempSpherical.setFromVector3(tempOffset.copy(camera.position).sub(controls.target))
        const turn = Math.atan2(
          Math.sin(focusAzimuthRef.current - tempSpherical.theta),
          Math.cos(focusAzimuthRef.current - tempSpherical.theta)
        )
        if (Math.abs(turn) < 0.01) {
          focusAzimuthRef.current = null
        } else {
          tempSpherical.theta += turn * Math.min(1, dt * 5)
          camera.position.setFromSpherical(tempSpherical).add(controls.target)
          controls.update()
        }
      }
    }
  })

  const controlsEnabled = phase === '3d' || phase === 'david'
  const isDavid = phase === 'david'

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={TARGET_2D}
      enabled={controlsEnabled}
      enablePan={false}
      enableDamping={isDavid}
      minDistance={isDavid ? 1.1 : 1.0}
      maxDistance={isDavid ? 7.5 : phase === '3d' ? 12 : 40}
      minPolarAngle={isDavid ? Math.PI * 0.16 : Math.PI / 2.8}
      maxPolarAngle={isDavid ? Math.PI * 0.64 : Math.PI / 1.8}
      autoRotate={isDavid && davidAutoRotate}
      autoRotateSpeed={0.65}
      onStart={() => {
        focusAzimuthRef.current = null
        if (isDavid) onDavidInteract?.()
      }}
    />
  )
}

// Use the same viewport coordinates as the projected members, even in a scaled embed.
function stageEvents(store) {
  return {
    ...events(store),
    compute(event, { gl, pointer, raycaster, camera }) {
      const rect = gl.domElement.getBoundingClientRect()
      pointer.set(
        (event.clientX - rect.left) / rect.width * 2 - 1,
        1 - (event.clientY - rect.top) / rect.height * 2
      )
      raycaster.setFromCamera(pointer, camera)
    }
  }
}

function UnifiedTestHook({ stageRef }) {
  useEffect(() => {
    const hook = {
      nodes: () => {
        if (stageRef.current.davidInteractive && stageRef.current.getDavidNodes) {
          return stageRef.current.getDavidNodes()
        }
        return stageRef.current.getCanaryNodes ? stageRef.current.getCanaryNodes() : []
      },
      phase: () => stageRef.current.phase,
      triggerGlitch: () => stageRef.current.triggerCanaryGlitch?.(),
      pokeCanary: () => stageRef.current.pokeCanary?.()
    }
    if (window.Cypress !== undefined || process.env.NODE_ENV !== 'production') {
      window.__interactiveModel = hook
    }
    return () => {
      if (window.__interactiveModel === hook) delete window.__interactiveModel
    }
  }, [stageRef])
  return null
}

function HomeStage({
  mode = '2d',
  reducedMotion = false,
  bleedTop = 0,
  nodes = [],
  selectedNodeId = null,
  onNodeHover,
  onNodeSelect,
  placements = [],
  heat = [],
  davidFocus = null,
  davidAutoRotate = false,
  davidHoveredId = null,
  davidSelectedId = null,
  onDavidHover,
  onDavidSelect,
  onDavidInteract,
  onPhaseChange,
  look,
  onAnimationsChange,
  onAnimationStateChange,
  ariaLabel
}) {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
  const config = defaultConfig.canary
  const wrapperRef = useRef(null)
  const [phase, setPhase] = useState(mode)
  const readyFlags = useRef({ rig: false, david: false })

  const stageRef = useRef({
    phase: mode,
    transition: null,
    transitionCount: 0,
    polyOpacity: mode === '2d' ? 1 : 0,
    polyReveal: mode === '2d' ? 0 : 1,
    wireOpacity: mode === '3d' ? 1 : 0,
    node3dBlend: mode === '3d' ? 1 : 0,
    nodesOpacity: mode === 'david' ? 0 : 1,
    gridOpacity: mode === '3d' ? 1 : 0,
    particlesOpacity: mode === '3d' ? 1 : 0,
    lights3d: mode === '3d' ? 1 : 0,
    lightsDavid: mode === 'david' ? 1 : 0,
    davidReveal: mode === 'david' ? 1 : 0,
    canaryInteractive: mode !== 'david',
    davidInteractive: mode === 'david',
    getCanaryNodes: null,
    getDavidNodes: null,
    canaryHit: null,
    pokeCanary: null,
    look,
    rigReady: false,
    rigShowcase: false
  })
  stageRef.current.look = look

  // The "Poke canary" control fires the same hop as tapping the perched bird.
  const pokeNonce = look.pokeNonce
  useEffect(() => {
    if (pokeNonce) stageRef.current.pokeCanary?.()
  }, [pokeNonce])

  // The "Glitch" control: a screen-space burst in 3D, the bird's wireframe glitch on David.
  const glitchNonce = look.glitchNonce
  const [glitching, setGlitching] = useState(false)
  useEffect(() => {
    if (!glitchNonce) return undefined
    if (stageRef.current.phase === 'david') {
      stageRef.current.triggerCanaryGlitch?.('tap')
      return undefined
    }
    setGlitching(true)
    const timer = window.setTimeout(() => setGlitching(false), GLITCH_BURST_MS)
    return () => window.clearTimeout(timer)
  }, [glitchNonce])

  const handlePhaseChange = useCallback((nextPhase) => {
    setPhase(nextPhase)
    onPhaseChange?.(nextPhase)
  }, [onPhaseChange])

  const handleRigReady = useCallback((ready) => {
    readyFlags.current.rig = ready
  }, [])

  const handleDavidReady = useCallback((ready) => {
    readyFlags.current.david = ready
  }, [])

  // Preload rigged canary & David cleanly after mount so transitions start immediately.
  useEffect(() => {
    useGLTF.preload(CANARY_URL)
    const timer = window.setTimeout(() => {
      useGLTF.preload(RIGGED_CANARY_URL)
      useGLTF.preload(DAVID_URL, DRACO_URL)
      useGLTF.preload(LEAF_URL, DRACO_URL)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [])

  // Tap vs drag gesture tracking for 2D & 3D canary nodes (matches InteractiveModel.js).
  const gesture = useMemo(() => ({
    pointers: new Map(),
    dragged: false,
    hit: false,
    move(event) {
      const start = this.pointers.get(event.pointerId)
      if (!start) return
      const dx = event.clientX - start.x
      const dy = event.clientY - start.y
      if (dx * dx + dy * dy > 36) this.dragged = true
    },
    isTap(event) {
      return this.pointers.has(event.pointerId) && !this.dragged && event.button === 0
    }
  }), [])

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return undefined
    const start = (event) => {
      if (!stageRef.current.canaryInteractive) return
      if (!wrapper.contains(event.target) && !gesture.pointers.size) return
      if (!gesture.pointers.size) {
        gesture.dragged = false
        gesture.hit = false
        onNodeHover?.(null)
      } else {
        gesture.dragged = true
      }
      gesture.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    }
    const move = (event) => gesture.move(event)
    const dismiss = (event) => {
      if (stageRef.current.canaryInteractive && gesture.isTap(event) && !gesture.hit) {
        onNodeSelect?.(null)
      }
    }
    const finish = (event) => {
      gesture.pointers.delete(event.pointerId)
    }
    const cancel = (event) => {
      gesture.dragged = true
      finish(event)
    }
    window.addEventListener('pointerdown', start, true)
    window.addEventListener('pointermove', move, true)
    window.addEventListener('pointerup', move, true)
    wrapper.addEventListener('pointerup', dismiss)
    window.addEventListener('pointerup', finish)
    window.addEventListener('pointercancel', cancel)
    return () => {
      window.removeEventListener('pointerdown', start, true)
      window.removeEventListener('pointermove', move, true)
      window.removeEventListener('pointerup', move, true)
      wrapper.removeEventListener('pointerup', dismiss)
      window.removeEventListener('pointerup', finish)
      window.removeEventListener('pointercancel', cancel)
    }
  }, [gesture, onNodeSelect, onNodeHover])

  const show3dPost = phase === '3d'

  return (
    <div ref={wrapperRef} style={{ width: '100%', height: '100%' }}>
      <Canvas
        events={stageEvents}
        camera={{ near: NEAR, far: 1000, fov: FOV_3D }}
        shadows
        dpr={[1, 2]}
        performance={{ min: 0.1 }}
        role="img"
        aria-label={ariaLabel}
      >

        <StormLights config={config} stageRef={stageRef} reducedMotion={reducedMotion} />
        <StudioLights stageRef={stageRef} />
        <NoirLights stageRef={stageRef} />
        <MoodLights stageRef={stageRef} reducedMotion={reducedMotion} />
        <HaloFloor stageRef={stageRef} y={CANARY_FLOOR_Y} reducedMotion={reducedMotion} />
        <FloatingParticles count={isMobile ? 50 : 200} stageRef={stageRef} reducedMotion={reducedMotion} />

        {/* Canary 2D polygonal + 3D wireframe + member nodes load immediately */}
        <Suspense fallback={null}>
          <PolygonalCanary stageRef={stageRef} config={config} />
          <CanaryNodes
            nodesData={nodes}
            selectedNodeId={selectedNodeId}
            onNodeSelect={onNodeSelect}
            onNodeHover={onNodeHover}
            gesture={gesture}
            stageRef={stageRef}
            config={config}
          />
          <UnifiedTestHook stageRef={stageRef} />
        </Suspense>

        {/* David statue + yellow rigged flying canary load independently without blocking 2D */}
        <Suspense fallback={null}>
          <DavidStage
            stageRef={stageRef}
            placements={placements}
            heat={heat}
            hoveredId={davidHoveredId}
            selectedId={davidSelectedId}
            onHover={onDavidHover}
            onSelect={onDavidSelect}
            onReady={handleDavidReady}
          />
          <FlyingCanary
            stageRef={stageRef}
            reducedMotion={reducedMotion}
            onReady={handleRigReady}
            onAnimationsChange={onAnimationsChange}
            onAnimationStateChange={onAnimationStateChange}
          />
        </Suspense>

        {show3dPost && (
          <EffectComposer multisampling={4}>
            <Bloom
              mipmapBlur={false}
              kernelSize={KernelSize.SMALL}
              luminanceThreshold={config.bloom.luminanceThreshold}
              luminanceSmoothing={config.bloom.luminanceSmoothing}
              intensity={config.bloom.intensity}
            />
            <Glitch active={glitching} mode={GlitchMode.CONSTANT_WILD} strength={config.glitch.strength} />
          </EffectComposer>
        )}

        <StageDirector
          mode={mode}
          phase={phase}
          reducedMotion={reducedMotion}
          stageRef={stageRef}
          bleedTop={bleedTop}
          davidFocus={davidFocus}
          davidAutoRotate={davidAutoRotate}
          onDavidInteract={onDavidInteract}
          onPhaseChange={handlePhaseChange}
          readyFlags={readyFlags}
        />
      </Canvas>
    </div>
  )
}

export { HomeStage }
