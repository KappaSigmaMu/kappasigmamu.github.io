// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { OrbitControls, PerspectiveCamera, useGLTF } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Bloom, EffectComposer, Glitch } from '@react-three/postprocessing'
import { KernelSize } from 'postprocessing'
import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { brandPalette, defaultConfig } from './helpers'
import { DAVID_CAMERA_TARGET, DAVID_URL, DRACO_URL, DavidStage, LEAF_URL } from './home/DavidStage'
import { FlyingCanary, RIGGED_CANARY_URL } from './home/FlyingCanary'
import { IrisPortalRing } from './home/IrisPortalRing'
import { CANARY_URL, CanaryNodes, PolygonalCanary } from './home/PolygonalCanary'

const DURATIONS = {
  '2d->3d': 1.85,
  '3d->david': 4.45,
  'david->2d': 1.35
}

const FOV_2D = 14
const FOV_3D = 35
const FOV_DAVID = 30
const TARGET_2D = new THREE.Vector3(0, 0.40, 0.004)
const HIGH_CONFIDENCE = '#e6007a'
const HIGHLIGHT = '#01ffff'

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function computeCameraFrames(aspect) {
  const safeAspect = Math.max(aspect || 1, 0.35)

  // 2D pure side profile (-X looking right so beak points screen right).
  const dist2d = Math.max(7.2, 10.6 / safeAspect)
  const pos2d = new THREE.Vector3(-dist2d, TARGET_2D.y, TARGET_2D.z)

  // 3D hero framing (matches existing InteractiveCanary framing).
  const dist3d = Math.max(2.1, 2.6 / safeAspect)
  const widthLimited = dist3d - 2.1
  const target3d = new THREE.Vector3(
    -0.06 + 0.02 * widthLimited,
    0.35 - 0.2 * widthLimited,
    0.16 - 0.03 * widthLimited
  )
  const pos3d = new THREE.Vector3(
    target3d.x + 0.776 * dist3d,
    target3d.y + 0.299 * dist3d,
    target3d.z + 0.555 * dist3d
  )
  const gridY = target3d.y + 0.299 * dist3d - 0.3 - 0.45 * widthLimited

  // David hero framing (full statue + perched canary on crown).
  const distDavid = Math.max(4.85, 2.4 / safeAspect)
  const dirDavid = new THREE.Vector3(0.85, 0.04, 4.1).normalize()
  const targetDavid = DAVID_CAMERA_TARGET.clone()
  const posDavid = targetDavid.clone().addScaledVector(dirDavid, distDavid)

  return {
    pos2d, target2d: TARGET_2D.clone(), dist2d,
    pos3d, target3d, dist3d, gridY,
    posDavid, targetDavid, distDavid
  }
}

// Orbiting storm lights matching the existing 3D wireframe canary.
function StormLights({ config, stageRef }) {
  const intensityScale = Math.max(...config.pointLight.intensity) < 10 ? 100 : 10
  const groupL = useRef(null)
  const groupR = useRef(null)
  const front = useRef(null)
  const lightL = useRef(null)
  const lightR = useRef(null)
  const lightF = useRef(null)

  useFrame((state) => {
    const mult = stageRef.current.lights3d
    const t = state.clock.getElapsedTime()
    let currentPosition = 15
    if (parseInt(t, 10) % 4 === 1) currentPosition = (Math.random() * 15) | 0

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
    const m = stageRef.current.lightsDavid
    if (hemiRef.current) hemiRef.current.intensity = 1.25 * m
    if (keyRef.current) keyRef.current.intensity = 2.35 * m
    if (rimPinkRef.current) rimPinkRef.current.intensity = 0.42 * m
    if (rimCyanRef.current) rimCyanRef.current.intensity = 0.36 * m
    if (bounceRef.current) bounceRef.current.intensity = 0.65 * m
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

function WireframeGrid({ stageRef }) {
  const gridRef = useRef(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    const mats = Array.isArray(grid.material) ? grid.material : [grid.material]
    mats.forEach((mat) => {
      mat.transparent = true
      mat.opacity = 0
    })
  }, [])

  useFrame(() => {
    const grid = gridRef.current
    if (!grid) return
    const s = stageRef.current
    grid.position.set(0, s.gridY, 0.28)
    grid.visible = s.gridOpacity > 0.005
    const mats = Array.isArray(grid.material) ? grid.material : [grid.material]
    mats.forEach((mat) => {
      mat.opacity = s.gridOpacity
    })
  })

  return <gridHelper ref={gridRef} args={[40, 40]} visible={false} />
}

function FloatingParticles({ count, stageRef }) {
  const meshRef = useRef(null)
  const matRef = useRef(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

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

  useFrame(() => {
    const mesh = meshRef.current
    const mat = matRef.current
    if (!mesh || !mat) return
    const opacity = stageRef.current.particlesOpacity
    mesh.visible = opacity > 0.005
    if (!mesh.visible) return
    mat.opacity = opacity * 0.3

    particles.forEach((particle, i) => {
      particle.t += particle.speed / 4
      const { t, factor, xFactor, yFactor, zFactor } = particle
      const s = Math.cos(t) / 6
      dummy.position.set(
        xFactor + Math.cos((t / 10) * factor) + (Math.sin(t) * factor) / 10,
        yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      )
      dummy.scale.set(s, s, s)
      dummy.rotation.set(s * 5, s * 5, s * 5)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]} visible={false}>
      <boxGeometry args={[1]} />
      <pointsMaterial
        ref={matRef}
        color={brandPalette.magenta}
        size={0.02}
        transparent
        sizeAttenuation={false}
        opacity={0}
      />
    </instancedMesh>
  )
}

const tempOffset = new THREE.Vector3()
const tempSpherical = new THREE.Spherical()
const startSpherical = new THREE.Spherical()
const endSpherical = new THREE.Spherical()
const lerpTarget = new THREE.Vector3()
const lerpPos = new THREE.Vector3()

function StageDirector({
  mode,
  phase,
  reducedMotion,
  stageRef,
  davidFocus,
  davidAutoRotate,
  onDavidInteract,
  onPhaseChange,
  readyFlags
}) {
  const { camera, size } = useThree()
  const controlsRef = useRef(null)
  const focusAzimuthRef = useRef(null)
  const targetModeRef = useRef(mode)
  const fromPosRef = useRef(new THREE.Vector3())
  const fromTargetRef = useRef(new THREE.Vector3())
  const fromFovRef = useRef(FOV_2D)
  const lastAspectRef = useRef(0)

  const frames = useMemo(
    () => computeCameraFrames(size.width / Math.max(size.height, 1)),
    [size.width, size.height]
  )

  useEffect(() => {
    focusAzimuthRef.current = davidFocus
      ? Math.atan2(davidFocus.normal[0], davidFocus.normal[2])
      : null
  }, [davidFocus])

  // Snap camera immediately on initial mount into the starting mode.
  useEffect(() => {
    const s = stageRef.current
    if (s.initialized) return
    s.initialized = true
    s.phase = mode
    s.transitionElapsed = 0
    if (mode === '2d') {
      camera.position.copy(frames.pos2d)
      camera.fov = FOV_2D
      camera.updateProjectionMatrix()
      camera.lookAt(frames.target2d)
      if (controlsRef.current) {
        controlsRef.current.target.copy(frames.target2d)
        controlsRef.current.update()
      }
    }
    onPhaseChange?.(mode)
  }, [camera, frames, mode, stageRef, onPhaseChange])

  // React to mode changes from the rotate button.
  useEffect(() => {
    const s = stageRef.current
    if (targetModeRef.current === mode) return
    const prevTarget = targetModeRef.current
    targetModeRef.current = mode

    if (reducedMotion) {
      s.phase = mode
      s.transitionElapsed = 0
      s.pendingTransition = null
      if (mode === '2d') {
        camera.position.copy(frames.pos2d)
        camera.fov = FOV_2D
        camera.updateProjectionMatrix()
        if (controlsRef.current) {
          controlsRef.current.target.copy(frames.target2d)
          controlsRef.current.update()
        }
      } else if (mode === '3d') {
        camera.position.copy(frames.pos3d)
        camera.fov = FOV_3D
        camera.updateProjectionMatrix()
        if (controlsRef.current) {
          controlsRef.current.target.copy(frames.target3d)
          controlsRef.current.update()
        }
      } else if (mode === 'david') {
        camera.position.copy(frames.posDavid)
        camera.fov = FOV_DAVID
        camera.updateProjectionMatrix()
        if (controlsRef.current) {
          controlsRef.current.target.copy(frames.targetDavid)
          controlsRef.current.update()
        }
      }
      onPhaseChange?.(mode)
      return
    }

    // Snapshot current camera so interrupted transitions glide smoothly from wherever the camera is.
    fromPosRef.current.copy(camera.position)
    fromTargetRef.current.copy(controlsRef.current ? controlsRef.current.target : frames.target2d)
    fromFovRef.current = camera.fov

    const nextTransition = `${prevTarget}->${mode}`
    if (DURATIONS[nextTransition]) {
      s.phase = nextTransition
      s.transitionElapsed = 0
      onPhaseChange?.(nextTransition)
    } else {
      s.phase = mode
      s.transitionElapsed = 0
      onPhaseChange?.(mode)
    }
  }, [mode, reducedMotion, camera, frames, stageRef, onPhaseChange])

  // Re-frame cleanly on viewport resize while settled in 2D or 3D.
  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1)
    if (Math.abs(aspect - lastAspectRef.current) < 0.005) return
    lastAspectRef.current = aspect
    const s = stageRef.current
    s.gridY = frames.gridY
    if (s.phase === '2d') {
      camera.position.copy(frames.pos2d)
      camera.fov = FOV_2D
      camera.updateProjectionMatrix()
      camera.lookAt(frames.target2d)
      if (controlsRef.current) {
        controlsRef.current.target.copy(frames.target2d)
        controlsRef.current.update()
      }
    } else if (s.phase === '3d') {
      camera.position.copy(frames.pos3d)
      camera.fov = FOV_3D
      camera.updateProjectionMatrix()
      if (controlsRef.current) {
        controlsRef.current.target.copy(frames.target3d)
        controlsRef.current.update()
      }
    }
  }, [size.width, size.height, camera, frames, stageRef])

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 20)
    const s = stageRef.current
    const controls = controlsRef.current
    s.gridY = frames.gridY

    // Advance active transition once required assets are ready.
    if (s.phase === '2d->3d') {
      s.transitionElapsed += dt
      const u = clamp01(s.transitionElapsed / DURATIONS['2d->3d'])
      const e = smoothstep(0, 1, u)

      // Orbit smoothly around the front (+Z beak) from -X side profile to 3D hero camera.
      startSpherical.setFromVector3(tempOffset.copy(fromPosRef.current).sub(fromTargetRef.current))
      endSpherical.setFromVector3(tempOffset.copy(frames.pos3d).sub(frames.target3d))
      // Ensure the orbit sweeps cleanly around the front (+Z, theta=0) rather than behind the tail.
      let dTheta = endSpherical.theta - startSpherical.theta
      if (dTheta < -Math.PI) dTheta += Math.PI * 2
      if (dTheta > Math.PI) dTheta -= Math.PI * 2

      const fov = fromFovRef.current + (FOV_3D - fromFovRef.current) * e
      const startHeight = 2 * startSpherical.radius * Math.tan((fromFovRef.current * Math.PI) / 360)
      const endHeight = 2 * endSpherical.radius * Math.tan((FOV_3D * Math.PI) / 360)
      const frameHeight = Math.exp(
        Math.log(Math.max(startHeight, 0.01))
        + (Math.log(Math.max(endHeight, 0.01)) - Math.log(Math.max(startHeight, 0.01))) * e
      )
      const radius = frameHeight / (2 * Math.tan((fov * Math.PI) / 360))

      tempSpherical.set(
        radius,
        startSpherical.phi + (endSpherical.phi - startSpherical.phi) * e,
        startSpherical.theta + dTheta * e
      )
      lerpTarget.lerpVectors(fromTargetRef.current, frames.target3d, e)
      lerpPos.setFromSpherical(tempSpherical).add(lerpTarget)

      camera.position.copy(lerpPos)
      camera.fov = fov
      camera.updateProjectionMatrix()
      camera.lookAt(lerpTarget)
      if (controls) {
        controls.target.copy(lerpTarget)
        controls.update()
      }

      // Visual blend: white 2D polygons dissolve via cyan/magenta scan into 3D wireframe!
      s.polyOpacity = 1
      s.polyReveal = smoothstep(0.08, 0.84, u)
      s.wireOpacity = smoothstep(0.18, 0.65, u)
      s.node3dBlend = smoothstep(0.12, 0.82, u)
      s.nodesOpacity = 1
      s.gridOpacity = smoothstep(0.32, 0.92, u)
      s.particlesOpacity = smoothstep(0.35, 0.95, u)
      s.lights3d = smoothstep(0.2, 0.8, u)
      s.lightsDavid = 0
      s.irisRadius = 0
      s.ringOpacity = 0
      s.canaryInteractive = false
      s.davidInteractive = false

      if (u >= 1) {
        s.phase = '3d'
        s.transitionElapsed = 0
        onPhaseChange?.('3d')
      }
      return
    }

    if (s.phase === '3d->david') {
      // Wait briefly if David or the rigged canary is still fetching on a slow network.
      if (readyFlags.current.rig && readyFlags.current.david) {
        s.transitionElapsed += dt
      }
      const t = s.transitionElapsed
      const duration = DURATIONS['3d->david']

      // Camera glides smoothly from current 3D view into David's full-body + crown framing
      // early enough to showcase the yellow canary sweeping across the dark background.
      const camU = smoothstep(0.45, 2.35, t)
      lerpTarget.lerpVectors(fromTargetRef.current, frames.targetDavid, camU)
      lerpPos.lerpVectors(fromPosRef.current, frames.posDavid, camU)
      camera.position.copy(lerpPos)
      camera.fov = fromFovRef.current + (FOV_DAVID - fromFovRef.current) * camU
      camera.updateProjectionMatrix()
      camera.lookAt(lerpTarget)
      if (controls) {
        controls.target.copy(lerpTarget)
        controls.update()
      }

      // Fade out 3D wireframe canary, cyan nodes, grid, and particles as yellow bird takes over.
      const exit3d = 1 - smoothstep(0.0, 0.35, t)
      s.polyOpacity = 0
      s.polyReveal = 1
      s.wireOpacity = exit3d
      s.node3dBlend = 1
      s.nodesOpacity = 1 - smoothstep(0.0, 0.45, t)
      s.gridOpacity = 1 - smoothstep(0.15, 0.85, t)
      s.particlesOpacity = 1 - smoothstep(0.15, 0.75, t)
      s.lights3d = exit3d
      s.lightsDavid = smoothstep(0.05, 0.55, t)

      // Tiny circle appears at screen center (0.85s -> 1.35s), holds tiny while yellow canary
      // flies around dark background toward it, then blooms open (2.25s -> 3.55s) revealing David!
      const tinyAppear = smoothstep(0.85, 1.35, t)
      const bloomOpen = smoothstep(2.25, 3.55, t)
      const radius = tinyAppear * 0.026 + Math.pow(bloomOpen, 1.65) * 1.48
      s.irisRadius = t >= 3.65 ? 3.0 : radius
      s.ringOpacity = tinyAppear * (1 - smoothstep(3.15, 3.65, t))

      s.canaryInteractive = false
      s.davidInteractive = false

      if (t >= duration) {
        s.phase = 'david'
        s.transitionElapsed = 0
        onPhaseChange?.('david')
      }
      return
    }

    if (s.phase === 'david->2d') {
      s.transitionElapsed += dt
      const t = s.transitionElapsed
      const u = clamp01(t / DURATIONS['david->2d'])

      // First half: iris closes down around David (0 -> 0.52).
      // Second half: camera settles on 2D side-profile and white polygonal canary scans back in!
      const closeU = smoothstep(0.0, 0.52, u)
      s.irisRadius = closeU >= 1 ? 0 : (1 - closeU) * 1.25
      s.ringOpacity = smoothstep(0.02, 0.14, u) * (1 - smoothstep(0.46, 0.58, u))

      const camU = smoothstep(0.42, 1.0, u)
      if (u < 0.48) {
        camera.position.copy(fromPosRef.current)
        camera.fov = fromFovRef.current
        camera.updateProjectionMatrix()
        camera.lookAt(fromTargetRef.current)
      } else {
        camera.position.copy(frames.pos2d)
        camera.fov = FOV_2D
        camera.updateProjectionMatrix()
        camera.lookAt(frames.target2d)
        if (controls) {
          controls.target.copy(frames.target2d)
          controls.update()
        }
      }

      const back2d = smoothstep(0.50, 0.96, u)
      s.polyOpacity = back2d
      s.polyReveal = 1 - smoothstep(0.52, 0.96, u)
      s.wireOpacity = 0
      s.node3dBlend = 0
      s.nodesOpacity = smoothstep(0.68, 1.0, u)
      s.gridOpacity = 0
      s.particlesOpacity = 0
      s.lights3d = 0
      s.lightsDavid = 1 - smoothstep(0.35, 0.65, u)
      s.canaryInteractive = false
      s.davidInteractive = false

      if (u >= 1) {
        s.phase = '2d'
        s.transitionElapsed = 0
        onPhaseChange?.('2d')
      }
      return
    }

    // Steady states
    if (s.phase === '2d') {
      camera.position.copy(frames.pos2d)
      if (Math.abs(camera.fov - FOV_2D) > 0.01) {
        camera.fov = FOV_2D
        camera.updateProjectionMatrix()
      }
      camera.lookAt(frames.target2d)
      if (controls) {
        controls.target.copy(frames.target2d)
      }
      s.polyOpacity = 1
      s.polyReveal = 0
      s.wireOpacity = 0
      s.node3dBlend = 0
      s.nodesOpacity = 1
      s.gridOpacity = 0
      s.particlesOpacity = 0
      s.lights3d = 0
      s.lightsDavid = 0
      s.irisRadius = 0
      s.ringOpacity = 0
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
      s.irisRadius = 0
      s.ringOpacity = 0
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
      s.irisRadius = 3.0
      s.ringOpacity = 0
      s.canaryInteractive = false
      s.davidInteractive = true

      // Smooth azimuth turn when stepping through David tattoos with arrow keys.
      if (focusAzimuthRef.current !== null && controls) {
        tempSpherical.setFromVector3(tempOffset.copy(camera.position).sub(frames.targetDavid))
        const turn = Math.atan2(
          Math.sin(focusAzimuthRef.current - tempSpherical.theta),
          Math.cos(focusAzimuthRef.current - tempSpherical.theta)
        )
        if (Math.abs(turn) < 0.01) {
          focusAzimuthRef.current = null
        } else {
          tempSpherical.theta += turn * Math.min(1, dt * 5)
          camera.position.setFromSpherical(tempSpherical).add(frames.targetDavid)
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
      triggerGlitch: (kind) => stageRef.current.triggerCanaryGlitch?.(kind)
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
  ariaLabel
}) {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
  const config = defaultConfig.canary
  const wrapperRef = useRef(null)
  const [phase, setPhase] = useState(mode)
  const readyFlags = useRef({ rig: false, david: false })

  const stageRef = useRef({
    initialized: false,
    phase: mode,
    transitionElapsed: 0,
    polyOpacity: mode === '2d' ? 1 : 0,
    polyReveal: mode === '2d' ? 0 : 1,
    wireOpacity: mode === '3d' ? 1 : 0,
    node3dBlend: mode === '3d' ? 1 : 0,
    nodesOpacity: mode === 'david' ? 0 : 1,
    gridOpacity: mode === '3d' ? 1 : 0,
    gridY: -0.12,
    particlesOpacity: mode === '3d' ? 1 : 0,
    lights3d: mode === '3d' ? 1 : 0,
    lightsDavid: mode === 'david' ? 1 : 0,
    irisRadius: mode === 'david' ? 3.0 : 0,
    ringOpacity: 0,
    canaryInteractive: mode !== 'david',
    davidInteractive: mode === 'david',
    getCanaryNodes: null,
    getDavidNodes: null
  })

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
        shadows
        dpr={[1, 2]}
        performance={{ min: 0.1 }}
        role="img"
        aria-label={ariaLabel}
      >
        <color attach="background" args={['#050505']} />
        <PerspectiveCamera makeDefault position={[-6.8, 0.4, 0.004]} fov={FOV_2D} near={0.1} far={1000} />

        <StormLights config={config} stageRef={stageRef} />
        <StudioLights stageRef={stageRef} />
        <WireframeGrid stageRef={stageRef} />
        <FloatingParticles count={isMobile ? 50 : 200} stageRef={stageRef} />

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
          />
        </Suspense>

        <IrisPortalRing stageRef={stageRef} />

        {/* Keep 3D Bloom + Glitch identical to today's 3D wireframe canary */}
        {show3dPost && (
          <EffectComposer multisampling={4}>
            <Bloom
              mipmapBlur={false}
              kernelSize={KernelSize.SMALL}
              luminanceThreshold={config.bloom.luminanceThreshold}
              luminanceSmoothing={config.bloom.luminanceSmoothing}
              intensity={config.bloom.intensity}
            />
            <Glitch
              active={!reducedMotion}
              delay={config.glitch.delay}
              strength={config.glitch.strength}
              duration={config.glitch.duration}
            />
          </EffectComposer>
        )}

        <StageDirector
          mode={mode}
          phase={phase}
          reducedMotion={reducedMotion}
          stageRef={stageRef}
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
