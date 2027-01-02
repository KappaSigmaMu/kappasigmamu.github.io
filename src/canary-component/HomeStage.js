// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { OrbitControls, useGLTF } from '@react-three/drei'
import { Canvas, events, extend, useFrame, useLoader, useThree } from '@react-three/fiber'
import { EffectComposer, Glitch, Noise, ToneMapping, Vignette } from '@react-three/postprocessing'
import { BlendFunction, BloomEffect, Effect, GlitchMode, KernelSize, ToneMappingMode } from 'postprocessing'
import React, { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { brandPalette, defaultConfig } from './helpers'
import { DAVID_CAMERA_TARGET, DAVID_CROWN, DAVID_URL, DRACO_URL, DavidStage, LEAF_URL } from './home/DavidStage'
import { FLIGHT, flightCamera } from './home/davidFlight'
import { useDavidNormals } from './home/davidNormals'
import { DOWN_TEXTURE_URL, FlyingCanary, RIGGED_CANARY_URL } from './home/FlyingCanary'
import { StageCadence } from './home/StageCadence'
import { StageLoading, StageViewport } from './home/StageLoading'
import { CANARY_FLOOR_Y, DAVID_ORIGIN } from './home/davidPlacement'
import { CANARY_URL, CanaryNodes, PolygonalCanary } from './home/PolygonalCanary'
import { DAVID_LIGHT_GAINS, KEY_SHADOW, MOODS, MoodLights, NoirLights, setLight, StageFloor } from './home/StageLook'

// A step keeps its canonical endpoints even when the director counts down.
const STEPS = {
  '2d->3d': { from: '2d', to: '3d', duration: 1.85 },
  '3d->david': { from: '3d', to: 'david', duration: FLIGHT.duration }
}

// Modes sit on one line: 2D and David always pass through 3D.
const ORDER = { '2d': 0, '3d': 1, david: 2 }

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
  return ['3d->david', -1]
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
    // Leave space for the reflected body, and keep the orbit pivot above the surface.
    THREE.MathUtils.clamp(0.35 - 0.2 * widthLimited, CANARY_FLOOR_Y + 0.1, 0.16),
    0.16 - 0.03 * widthLimited
  )

  // Leave room below the pedestal for its reflection and above the crown for the bird.
  const targetDavid = DAVID_CAMERA_TARGET.clone()
  const distDavid = Math.max(5.2, 2.4 / safeAspect)
  const dirDavid = new THREE.Vector3(0.85, 0.28, 4.1).normalize()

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
      pos: targetDavid.clone().addScaledVector(dirDavid, distDavid),
      target: targetDavid,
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
    if (!mult && !lightL.current.visible) return
    const intensityScale = 3
    const t = reducedMotion ? 0.75 : state.clock.elapsedTime * 0.55
    const currentPosition = 12 + Math.sin(t * 1.7) * 2
    const x = Math.sin(t) / 4
    const y = Math.cos(t) / 4
    groupL.current.position.set(x * currentPosition, y * currentPosition, y * currentPosition)
    groupR.current.position.set(y * 10, x * 10, x * 10)
    front.current.position.set(x * 10, y * 10, x * 10)

    setLight(lightL.current, config.pointLight.intensity[0] * intensityScale * mult)
    setLight(lightR.current, config.pointLight.intensity[1] * intensityScale * mult)
    setLight(lightF.current, config.pointLight.intensity[2] * intensityScale * mult)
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
    const studio = lights3d * look.lightIntensity * (look.lighting === 'studio' ? 1 : look.lighting === 'storm' ? 0.72 : 0)
    // Aurora has its own warm key; only Neon needs extra neutral fill.
    const fillPlumage = look.lighting === 'neon'
    setLight(hemiRef.current, 1.25 * (lightsDavid * gains[0] + studio) + (fillPlumage ? 1.35 * lights3d * look.lightIntensity : 0))
    setLight(keyRef.current, 2.35 * (lightsDavid * gains[1] + studio))
    if (studio > 0 || lightsDavid > 0) {
      stageRef.current.keyLight = keyRef.current
      stageRef.current.rimLight = rimPinkRef.current
    } else if (!lights3d) {
      stageRef.current.keyLight = null
      stageRef.current.rimLight = null
    }
    setLight(rimPinkRef.current, 0.42 * (lightsDavid * gains[2] + studio))
    setLight(rimCyanRef.current, 0.36 * (lightsDavid * gains[3] + studio))
    setLight(bounceRef.current, 0.65 * (lightsDavid * gains[4] + studio))
  })

  return (
    <>
      <hemisphereLight ref={hemiRef} args={['#ffffff', '#4a4347', 0]} />
      <directionalLight ref={keyRef} position={[2.5, 4.5, 5.2]} intensity={0} color="#fff7eb" {...KEY_SHADOW} />
      <directionalLight ref={rimPinkRef} position={[-4, 2, -3]} intensity={0} color={HIGH_CONFIDENCE} />
      <directionalLight ref={rimCyanRef} position={[4, 1.5, -4]} intensity={0} color={HIGHLIGHT} />
      <directionalLight ref={bounceRef} position={[-2, -2, 4]} intensity={0} color="#ffe8b8" />
    </>
  )
}

// Ash rain in the brand's neon: magenta and cyan flakes fall slowly through a box around the
// bird, sway, and tumble. The whole animation runs in the vertex shader, so the CPU never
// touches the buffer after upload. On water a second draw of the same buffer mirrors every
// flake below the surface, weighted by the water shader's own Fresnel and distance falloff,
// so the reflection stays live without re-rendering the mirror each frame.
const ASH_BOX = [9, 4.2, 8]
// David's camera frames the whole field, where the 3D camera sits inside it.
const DAVID_ASH_DENSITY = 0.4
const ASH_VERTEX = /* glsl */ `
  attribute vec4 seed;
  uniform float uTime;
  uniform float uFloor;
  uniform float uPixels;
  uniform float uBaseCount;
  uniform float uExtraOpacity;
  uniform vec2 uCenter;
  uniform vec2 uOrigin;
  uniform float uDensity;
  uniform vec3 uMagenta;
  uniform vec3 uCyan;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpin;
  varying float vTilt;
  varying float vBlur;
  varying float vShape;
  varying float vHaze;
  void main() {
    vec3 box = vec3(${ASH_BOX.join(', ')});
    float fall = 0.07 + 0.1 * seed.x;
    float t = uTime + seed.w * 40.0;
    vec3 p = position;
    p.y = uFloor + mod(p.y - uTime * fall, box.y);
    p.x += uTime * 0.035 + sin(t * (0.35 + 0.3 * seed.y)) * 0.22;
    p.z += cos(t * (0.28 + 0.25 * seed.z)) * 0.16;
    // The field repeats across the world; the box only picks the copy around the orbit target,
    // so flakes hold their place while the camera flies to David.
    p.xz = uOrigin + mod(p.xz - uOrigin + box.xz * 0.5, box.xz) - box.xz * 0.5;
    vec2 edge = 1.0 - smoothstep(box.xz * 0.5 - 0.7, box.xz * 0.5, abs(p.xz - uOrigin));
    float height = p.y - uFloor;
    float reflectance = 1.0;
    #ifdef MIRROR
      p.y = uFloor - height;
      p.xz += sin(uTime * 1.7 + p.zx * 9.0) * min(height * 0.016, 0.012);
      // Where the eye ray to the mirrored flake crosses the surface, as in the water shader.
      vec3 surface = mix(cameraPosition, p, (cameraPosition.y - uFloor) / (cameraPosition.y - p.y));
      float radius = length(surface.xz - uCenter);
      float facing = clamp(normalize(cameraPosition - p).y, 0.0, 1.0);
      float fresnel = 0.02 + 0.98 * pow(1.0 - facing, 5.0);
      reflectance = min(fresnel * 2.65, 0.82) * exp(-radius * 0.62) * (1.0 - smoothstep(1.4, 7.5, radius));
    #endif
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = -mv.z;
    // Flakes of 0.014 to 0.054 units (the bird stands about 0.6 tall), capped so the ones
    // grazing the lens stay cheap to fill.
    gl_PointSize = min(uPixels * (0.014 + 0.04 * seed.y * seed.y) / depth, uPixels * 0.05);
    vSpin = seed.z * 6.2832 + t * (seed.x - 0.5) * 1.6;
    vTilt = abs(cos(t * (0.6 + seed.y) + seed.z * 3.0)) * 0.7 + 0.3;
    vBlur = 0.35 - smoothstep(0.8, 3.0, depth) * 0.27;
    vShape = seed.w * 6.2832;
    vHaze = mix(1.0, 0.5, smoothstep(2.0, 9.0, depth));
    vColor = fract(seed.z * 7.13) < 0.55 ? uMagenta : uCyan;
    float ground = smoothstep(0.0, 0.12, height);
    float top = 1.0 - smoothstep(box.y - 0.6, box.y, height);
    float far = 1.0 - smoothstep(6.0, 11.0, depth);
    vAlpha = ground * top * far * edge.x * edge.y * (0.55 + 0.45 * seed.x) * reflectance;
    if (float(gl_VertexID) >= uBaseCount) vAlpha *= uExtraOpacity;
    // Each flake has its own cutoff, so thinning fades flakes out one by one.
    vAlpha *= 1.0 - smoothstep(uDensity, uDensity + 0.08, fract(seed.x * 37.1 + seed.w * 11.3));
  }
`

const ASH_FRAGMENT = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpin;
  varying float vTilt;
  varying float vBlur;
  varying float vShape;
  varying float vHaze;
  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float halo = exp(-dot(q, q) * 19.0);
    #ifdef MIRROR
      // Water spreads the glint sideways and erases the flake's jagged silhouette.
      q.y *= 1.55;
      float flake = exp(-dot(q, q) * 12.0);
    #else
      q = mat2(cos(vSpin), -sin(vSpin), sin(vSpin), cos(vSpin)) * q;
      q.y /= vTilt;
      float a = atan(q.y, q.x);
      float edge = 0.32 + 0.04 * sin(a * 3.0 + vShape) + 0.02 * sin(a * 7.0 + vShape * 2.3);
      float flake = 1.0 - smoothstep(edge - vBlur, edge, length(q));
    #endif
    float alpha = mix(flake, 1.0, halo * 0.55);
    if (alpha < 0.01) discard;
    vec3 color = vColor * (0.9 + 0.6 * flake * vTilt) * vHaze;
    gl_FragColor = vec4(color, alpha * uOpacity * vAlpha);
    #include <colorspace_fragment>
  }
`

function AshRain({ isMobile, degraded, stageRef, reducedMotion }) {
  const fullCount = isMobile ? 400 : 1100
  const meshRef = useRef(null)
  const mirrorRef = useRef(null)
  const geometry = useMemo(() => {
    const positions = new Float32Array(fullCount * 3)
    const seeds = new Float32Array(fullCount * 4)
    for (let i = 0; i < fullCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * ASH_BOX[0]
      positions[i * 3 + 1] = Math.random() * ASH_BOX[1]
      positions[i * 3 + 2] = (Math.random() - 0.5) * ASH_BOX[2]
      for (let j = 0; j < 4; j++) seeds[i * 4 + j] = Math.random()
    }
    const buffer = new THREE.BufferGeometry()
    buffer.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    buffer.setAttribute('seed', new THREE.BufferAttribute(seeds, 4))
    return buffer
  }, [fullCount])
  useEffect(() => () => geometry.dispose(), [geometry])
  // Built here rather than as JSX so both draws share one set of uniform objects.
  const [material, mirrorMaterial] = useMemo(() => {
    const shared = {
      uMagenta: { value: new THREE.Color(brandPalette.magenta) },
      uCyan: { value: new THREE.Color(brandPalette.ciano) },
      uOpacity: { value: 0 }, uTime: { value: 0 }, uFloor: { value: CANARY_FLOOR_Y }, uPixels: { value: 1 },
      uBaseCount: { value: isMobile ? 240 : 550 },
      uExtraOpacity: { value: -1 },
      uCenter: { value: new THREE.Vector2() },
      uOrigin: { value: new THREE.Vector2() },
      uDensity: { value: 1 }
    }
    const make = (uniforms, defines) => new THREE.ShaderMaterial({
      uniforms, defines, vertexShader: ASH_VERTEX, fragmentShader: ASH_FRAGMENT, transparent: true, depthWrite: false
    })
    // The mirror's opacity also follows the floor's fade.
    return [make(shared, {}), make({ ...shared, uOpacity: { value: 0 } }, { MIRROR: 1 })]
  }, [isMobile])
  useEffect(() => () => {
    material.dispose()
    mirrorMaterial.dispose()
  }, [material, mirrorMaterial])
  const { uniforms } = material

  useFrame(({ clock, gl, camera, size, controls }, delta) => {
    const { look, particlesOpacity, gridOpacity, lightsDavid, feet } = stageRef.current
    const mesh = meshRef.current
    const mirror = mirrorRef.current
    mesh.visible = look.particles && particlesOpacity > 0.005
    mirror.visible = mesh.visible && look.floor === 'water' && gridOpacity > 0.005 && camera.position.y > CANARY_FLOOR_Y
    if (!mesh.visible) {
      uniforms.uExtraOpacity.value = -1
      return
    }
    // Fade only the extra flakes, then trim both draws to the same stable prefix.
    const target = degraded ? 0 : 1
    const current = uniforms.uExtraOpacity.value
    if (current !== target) {
      const step = Math.min(delta, 0.05) * 4
      const next = current < 0 ? target : clamp01(current + (degraded ? -step : step))
      uniforms.uExtraOpacity.value = next
      geometry.setDrawRange(0, next ? fullCount : uniforms.uBaseCount.value)
    }
    uniforms.uTime.value = reducedMotion ? 0 : clock.elapsedTime
    uniforms.uOpacity.value = particlesOpacity * 0.85
    mirrorMaterial.uniforms.uOpacity.value = uniforms.uOpacity.value * gridOpacity
    // The water is centred on the bird's resting feet.
    if (feet) uniforms.uCenter.value.set(feet.x, feet.y)
    if (controls) uniforms.uOrigin.value.set(controls.target.x, controls.target.z)
    uniforms.uDensity.value = 1 - (1 - DAVID_ASH_DENSITY) * lightsDavid
    // Pixels per world unit at distance 1.
    uniforms.uPixels.value = size.height * gl.getPixelRatio() * 0.5 * camera.projectionMatrix.elements[5]
  })

  return (
    <>
      <points ref={meshRef} geometry={geometry} material={material} visible={false} frustumCulled={false} />
      <points ref={mirrorRef} geometry={geometry} material={mirrorMaterial} visible={false} frustumCulled={false} />
    </>
  )
}

const tempOffset = new THREE.Vector3()
const tempSpherical = new THREE.Spherical()
const startSpherical = new THREE.Spherical()
const endSpherical = new THREE.Spherical()
const lerpTarget = new THREE.Vector3()
const lerpPos = new THREE.Vector3()
const flightPose = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: FOV_3D }
const statueAzimuth = Math.atan2(DAVID_ORIGIN.x, DAVID_ORIGIN.z)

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
  const { camera, size, gl } = useThree()
  // A restored context comes back with an opaque clear colour, and the scene pass
  // no longer clears a second time, so re-apply the transparent one.
  useEffect(() => {
    const restoreClear = () => gl.setClearAlpha(gl.getClearAlpha())
    gl.domElement.addEventListener('webglcontextrestored', restoreClear)
    return () => gl.domElement.removeEventListener('webglcontextrestored', restoreClear)
  }, [gl])
  const controlsRef = useRef(null)
  const focusAzimuthRef = useRef(null)
  const targetRef = useRef(mode)
  const lastAspectRef = useRef(0)
  const viewHeight = Math.max(size.height - bleedTop, 1)

  const frames = useMemo(
    () => computeCameraFrames(size.width / viewHeight),
    [size.width, viewHeight]
  )

  // The manual camera keeps Fiber's DPR updates from substituting the full
  // canvas aspect for the frame below the intro. Both paths refresh projection.
  useLayoutEffect(() => {
    if (bleedTop > 0) {
      camera.setViewOffset(size.width, viewHeight, 0, -bleedTop, size.width, size.height)
    } else {
      camera.aspect = size.width / viewHeight
      camera.clearViewOffset()
    }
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
      returnFlight: key === '3d->david' && fromMode === 'david',
      cameraTarget: current.target,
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

  // A new mode either starts a step, or turns the running one around when the step is leaving
  // toward it, e.g. an outbound flight heads home again when 2D is picked mid-air.
  useEffect(() => {
    const s = stageRef.current
    if (targetRef.current === mode && !(reducedMotion && s.transition)) return
    targetRef.current = mode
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
    const heading = transition.dir > 0 ? step.to : step.from
    const leaving = transition.dir > 0 ? step.from : step.to
    if (Math.abs(ORDER[mode] - ORDER[leaving]) < Math.abs(ORDER[mode] - ORDER[heading])) {
      transition.dir = -transition.dir
      onPhaseChange?.(phaseName(transition.key, transition.dir))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, reducedMotion])

  // Re-frame cleanly on viewport resize while settled in 2D or 3D.
  useLayoutEffect(() => {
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
    let fov = from.fov + (to.fov - from.fov) * e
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
    // A portrait paper view may start beyond David's orbit. Pass inside him
    // rather than through him, widening the lens to preserve the framing.
    if (tempSpherical.radius > 12) {
      const gap = Math.cos(tempSpherical.theta - statueAzimuth)
      tempSpherical.radius -= (tempSpherical.radius - 12) * smoothstep(0.72, 0.97, gap)
      fov = 360 / Math.PI * Math.atan(frameHeight / (2 * tempSpherical.radius))
    }
    lerpTarget.lerpVectors(from.target, to.target, e)
    lerpPos.setFromSpherical(tempSpherical).add(lerpTarget)
    placeCamera(lerpPos, lerpTarget, fov)

    // Finish the paper sweep before the rig can leave idle frame zero.
    s.polyReveal = smoothstep(0.05, 0.49, u)
    s.polyOpacity = 1 - smoothstep(0.42, 0.49, u)
    s.wireOpacity = smoothstep(0.01, 0.14, u)
    s.node3dBlend = smoothstep(0.08, 0.49, u)
    s.nodesOpacity = 1
    s.gridOpacity = smoothstep(0.08, 0.92, u)
    s.particlesOpacity = smoothstep(0.24, 0.95, u)
    s.lights3d = smoothstep(0.02, 0.74, u)
    s.lightsDavid = 0
  }

  const apply3dDavid = (s, transition) => {
    const t = transition.time
    flightCamera(t, transition.from, transition.to, flightPose, transition.returnFlight, DAVID_CROWN, camera.aspect)
    setNear(FLIGHT_NEAR)
    placeCamera(flightPose.pos, flightPose.target, flightPose.fov)
    transition.cameraTarget = flightPose.target

    const returning = transition.returnFlight
    const hero = returning ? 1 - smoothstep(0.55, 2.35, t) : 1 - smoothstep(0, 0.55, t)
    s.polyOpacity = 0
    s.polyReveal = 1
    s.wireOpacity = hero
    s.node3dBlend = 1
    s.nodesOpacity = 1 - smoothstep(0, returning ? 0.72 : 0.4, t)
    // Release the contact shadow as the bird climbs away from the water.
    const clear = FLIGHT.lift + 0.23
    if (returning) {
      s.waterBlend = smoothstep(1.22, 2.46, t)
      s.gridOpacity = 1 - s.waterBlend
      s.lights3d = hero
    } else {
      s.gridOpacity = 1 - smoothstep(FLIGHT.lift, clear, t)
      s.waterBlend = smoothstep(clear, 2.15, t)
      s.lights3d = 1 - smoothstep(FLIGHT.lift, 2.15, t)
    }
    s.particlesOpacity = 1
    s.lightsDavid = 1 - s.lights3d
  }

  const APPLY = { '2d->3d': apply2d3d, '3d->david': apply3dDavid }

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 20)
    const s = stageRef.current
    const controls = controlsRef.current
    s.waterOpacity = 1
    s.waterBlend = s.phase === 'david' ? 1 : 0

    const transition = s.transition
    if (transition) {
      const step = STEPS[transition.key]
      // A slow network may still be fetching David or the rigged canary.
      const waiting = !readyFlags.current.rig || (transition.key === '3d->david' && !readyFlags.current.david)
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
      s.canaryInteractive = true
      s.davidInteractive = false
    } else if (s.phase === 'david') {
      s.polyOpacity = 0
      s.polyReveal = 1
      s.wireOpacity = 0
      s.node3dBlend = 1
      s.nodesOpacity = 0
      s.gridOpacity = 0
      s.particlesOpacity = 1
      s.lights3d = 0
      s.lightsDavid = 1
      s.canaryInteractive = false
      s.davidInteractive = true

      // Close-ups can orbit lower than wide shots. Clamp only the elevation if
      // a zoom-out or enabling water has already put the eye below the limit.
      if (controls && s.look.floor === 'water') {
        const radius = camera.position.distanceTo(controls.target)
        controls.maxPolarAngle = Math.min(Math.PI * 0.64, Math.acos((0.05 - controls.target.y) / radius))
        if (camera.position.y < 0.04) {
          tempSpherical.setFromVector3(tempOffset.copy(camera.position).sub(controls.target))
          tempSpherical.phi = controls.maxPolarAngle
          camera.position.setFromSpherical(tempSpherical).add(controls.target)
          camera.lookAt(controls.target)
        }
      } else if (controls) controls.maxPolarAngle = Math.PI * 0.64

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
          tempSpherical.theta += turn * (reducedMotion ? 1 : Math.min(1, dt * 5))
          camera.position.setFromSpherical(tempSpherical).add(controls.target)
          controls.update()
        }
      }
    }
  }, -0.75)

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
      maxPolarAngle={isDavid ? Math.PI * 0.64 : Math.PI / 2 - 0.04}
      autoRotate={isDavid && davidAutoRotate && !reducedMotion}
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

function FirstFrame({ stageRef, readyFlags, request, reveal }) {
  const invalidate = useThree(state => state.invalidate)
  const pending = useRef(null)
  useLayoutEffect(() => {
    pending.current = null
    invalidate()
  }, [request, invalidate])
  useFrame(({ gl }) => {
    const { phase, look, waterOpacity, waterRendered } = stageRef.current
    if (phase !== '2d' && !readyFlags.current.rig) return
    if (phase === 'david' && !readyFlags.current.david) return
    // Count only draws after the models and this quality tier were committed.
    const frame = gl.info.render.frame
    if (pending.current === null) {
      pending.current = frame
      stageRef.current.waterRendered = false
    }
    if (pending.current === frame || (look.floor === 'water' && waterOpacity > 0.005 && !waterRendered)) {
      invalidate()
      return
    }
    reveal(request)
  })
  return null
}

// Direct paper encodes color before alpha blending. Match it in the final
// EffectPass, which otherwise encodes already-premultiplied linear RGB.
const PAPER_ALPHA = /* glsl */ `
  uniform float paperWeight;
  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    outputColor = inputColor;
    float a = inputColor.a;
    if (paperWeight > 0.0 && a < 1.0) {
      vec3 straight = clamp(inputColor.rgb / max(a, 1e-6), 0.0, 1.0);
      vec3 encoded = sRGBTransferOETF(vec4(straight, a)).rgb * a;
      // The pass still applies its normal output transfer after all effects.
      vec3 paper = sRGBTransferEOTF(vec4(encoded, a)).rgb;
      outputColor.rgb = mix(inputColor.rgb, paper, paperWeight);
    }
  }
`

function matchesBloomTarget(target, output) {
  return target.width === output.width && target.height === output.height &&
    target.texture.type === output.texture.type && target.texture.format === output.texture.format &&
    target.texture.minFilter === output.texture.minFilter && target.texture.magFilter === output.texture.magFilter
}

class StageBloomEffect extends BloomEffect {
  constructor(config) {
    super({ ...config, blendFunction: BlendFunction.ADD, mipmapBlur: false, kernelSize: KernelSize.SMALL })
  }

  update(renderer, inputBuffer, deltaTime) {
    const map = this.uniforms.get('map')
    if (!this.intensity) {
      // Keep the composite shader linked through flight, even before the first nonzero frame.
      map.value = null
      return
    }

    const pass = this.blurPass
    const { blurMaterial, copyMaterial, renderTargetA, renderTargetB } = pass
    const output = this.renderTarget
    // Three writes non-XR RGBA16F targets in working space, even when the
    // package tags Bloom.Target as sRGB. Only bypass an identity copy.
    if (!this.luminancePass.enabled || this.mipmapBlurPass.enabled || pass.renderToScreen ||
      blurMaterial.kernelSize !== KernelSize.SMALL || copyMaterial.dithering || copyMaterial.channelWeights ||
      copyMaterial.uniforms.opacity.value !== 1 || copyMaterial.depthWrite || !copyMaterial.colorWrite ||
      copyMaterial.blending !== THREE.NoBlending || THREE.ColorManagement.workingColorSpace !== THREE.LinearSRGBColorSpace ||
      output.texture.type !== THREE.HalfFloatType || output.texture.format !== THREE.RGBAFormat ||
      !matchesBloomTarget(renderTargetA, output) || !matchesBloomTarget(renderTargetB, output)) {
      map.value = this.texture
      super.update(renderer, inputBuffer, deltaTime)
      return
    }

    this.luminancePass.render(renderer, inputBuffer)
    let source = this.luminancePass.renderTarget
    const kernels = blurMaterial.kernelSequence
    pass.fullscreenMaterial = blurMaterial
    try {
      for (let i = 0; i < kernels.length; i++) {
        const destination = i % 2 === 0 ? renderTargetA : renderTargetB
        blurMaterial.kernel = kernels[i]
        blurMaterial.inputBuffer = source.texture
        renderer.setRenderTarget(destination)
        renderer.render(pass.scene, pass.camera)
        source = destination
      }
      map.value = source.texture
    } finally {
      pass.fullscreenMaterial = copyMaterial
    }
  }
}

const StageBloom = extend(StageBloomEffect)

function StagePost({ stageRef, config, degraded, glitching, multisampling, sceneEffects, low }) {
  // Changing the JSX sample count rebuilds the composer and its effects.
  // Resize only its render targets when the sample budget changes.
  const configureSamples = useCallback(composer => {
    if (composer) composer.multisampling = multisampling
  }, [multisampling])
  const bloom = useRef(null)
  const tone = useRef(null)
  const vignette = useRef(null)
  const noise = useRef(null)
  const [bloomMounted, setBloomMounted] = useState(!degraded)
  const bloomWeight = useRef(degraded ? 0 : 1)
  const bloomEnabled = sceneEffects && !low
  const paper = useMemo(() => {
    const { lights3d, lightsDavid } = stageRef.current
    const weight = new THREE.Uniform(1 - clamp01(lights3d + lightsDavid))
    const effect = new Effect('PaperAlpha', PAPER_ALPHA, {
      blendFunction: BlendFunction.SRC,
      uniforms: new Map([['paperWeight', weight]])
    })
    return { effect, weight }
  }, [stageRef])
  useEffect(() => () => paper.effect.dispose(), [paper])

  useFrame((_, delta) => {
    const { lights3d, lightsDavid } = stageRef.current
    // Keep a single HDR pipeline through the flight. Paper is ungraded, just like
    // direct canvas rendering once the composer unmounts.
    const grade = clamp01(lights3d + lightsDavid)
    paper.weight.value = 1 - grade
    if (tone.current) tone.current.blendMode.opacity.value = grade
    if (bloom.current) {
      const step = Math.min(delta, 0.05) * 4
      bloomWeight.current = clamp01(bloomWeight.current + (degraded ? -step : step))
      bloom.current.intensity = config.bloom.intensity * lights3d * bloomWeight.current
      if (degraded && bloomMounted && !bloomWeight.current) setBloomMounted(false)
    } else if (!bloomEnabled) {
      bloomWeight.current = degraded ? 0 : 1
    }
    if (!degraded && !bloomMounted) setBloomMounted(true)
    if (vignette.current) vignette.current.blendMode.opacity.value = lights3d
    if (noise.current) noise.current.blendMode.opacity.value = 0.35 * lights3d
  })

  return (
    // RenderPass clears the scene. The post passes overwrite their entire targets.
    <EffectComposer ref={configureSamples} multisampling={0} autoClear={false}>
      {bloomEnabled && bloomMounted && <StageBloom ref={bloom} args={[config.bloom]} />}
      {glitching && <Glitch active mode={GlitchMode.CONSTANT_WILD} strength={config.glitch.strength} />}
      <ToneMapping ref={tone} mode={ToneMappingMode.NEUTRAL} blendFunction={BlendFunction.NORMAL} />
      {sceneEffects && <Vignette ref={vignette} offset={0.3} darkness={0.55} />}
      {sceneEffects && <Noise ref={noise} premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.35} />}
      <primitive object={paper.effect} />
    </EffectComposer>
  )
}

// Only light types, counts and shadow casters enter the program key. Keep the
// compile rigs isolated so a warmup never changes the live lights or their maps.
function flightLights(lighting, davidLighting, shadows) {
  const lights = new THREE.Scene()
  const studio = lighting === 'studio' || lighting === 'storm'
  const gallery = davidLighting && DAVID_LIGHT_GAINS[davidLighting]
  if (studio || gallery || lighting === 'neon') lights.add(new THREE.HemisphereLight())
  if (studio || gallery) {
    const count = studio || gallery[4] ? 4 : 3
    for (let i = 0; i < count; i++) {
      const light = new THREE.DirectionalLight()
      light.castShadow = shadows && studio && i === 0
      lights.add(light)
    }
  }
  if (lighting === 'storm') {
    lights.add(new THREE.PointLight(), new THREE.PointLight(), new THREE.PointLight())
  } else if (lighting === 'noir') {
    const key = new THREE.DirectionalLight()
    key.castShadow = shadows
    lights.add(key, new THREE.DirectionalLight())
  } else if (MOODS[lighting]) {
    MOODS[lighting].forEach(({ type }, index) => {
      if (type === 'ambient') return
      const light = type === 'spot' ? new THREE.SpotLight()
        : type === 'point' ? new THREE.PointLight()
          : type === 'hemisphere' ? new THREE.HemisphereLight() : new THREE.DirectionalLight()
      light.castShadow = shadows && index === 0
      lights.add(light)
    })
  }
  return lights
}

function FlightPrograms({ runtime, children, look, degraded }) {
  const { gl, camera } = useThree()
  const statue = useRef(null)
  const { lighting, davidLighting } = look
  const shadows = look.floor !== 'off'
  useEffect(() => {
    if (!runtime && !statue.current) return
    const models = new THREE.Group()
    if (runtime) {
      for (const mesh of runtime.meshes) {
        const bird = mesh.clone(false)
        bird.material = degraded ? runtime.lowPlumage : runtime.fullPlumage
        models.add(bird)
      }
      if (!degraded) {
        for (const shell of runtime.contours) models.add(shell.clone(false))
      }
    } else {
      statue.current.traverse(object => {
        if (!object.isMesh) return
        const material = Array.isArray(object.material) ? object.material[0] : object.material
        if (material.isMeshStandardMaterial) models.add(object.clone(false))
      })
    }

    // compileAsync submits synchronously, then Three polls the programs. Match
    // the composer's linear offscreen output only during submission, never draw.
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false })
    const previous = gl.getRenderTarget()
    try {
      gl.setRenderTarget(target)
      gl.compileAsync(models, camera, flightLights(lighting, davidLighting, shadows))
      gl.compileAsync(models, camera, flightLights(null, davidLighting, false))
      if (runtime && lighting !== 'studio' && lighting !== 'storm') {
        gl.compileAsync(models, camera, flightLights(lighting, null, shadows))
      }
    } finally {
      gl.setRenderTarget(previous)
      target.dispose()
    }
  }, [gl, camera, runtime, degraded, lighting, davidLighting, shadows])

  return children ? <group ref={statue}>{children}</group> : null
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
  onSlow,
  ariaLabel
}) {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
  const [coarse] = useState(() => window.matchMedia('(pointer: coarse)'))
  const smallTouch = coarse.matches && Math.min(window.innerWidth, window.innerHeight) <= 600
  const constrained = smallTouch || navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4
  const config = defaultConfig.canary
  const wrapperRef = useRef(null)
  const [area, setArea] = useState(() => window.innerWidth * window.innerHeight)
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width && height) setArea(width * height)
    })
    observer.observe(wrapperRef.current)
    return () => observer.disconnect()
  }, [])

  // Budget the actual viewport, not the display. Keep Medium's learned DPR
  // separate so an explicit preset never overwrites it or responds to FPS.
  const low = look.quality === 'low'
  const max = look.quality === 'max'
  const [native, setNative] = useState(() => window.devicePixelRatio || 1)
  useEffect(() => {
    const resolution = window.matchMedia(`(resolution: ${native}dppx)`)
    const update = () => setNative(window.devicePixelRatio || 1)
    resolution.addEventListener('change', update)
    return () => resolution.removeEventListener('change', update)
  }, [native])
  const mediumLimit = Math.min(native, constrained ? 1 : isMobile ? 1.25 : 1.5)
  const [adaptiveDpr, setAdaptiveDpr] = useState(() => isMobile ? Math.min(1, mediumLimit) : mediumLimit)
  const maxBudget = constrained || isMobile ? 4000000 : 6400000
  const budget = max ? maxBudget : low ? 1400000 : constrained ? 1800000 : 2800000
  const pixelLimit = Math.sqrt(budget / Math.max(1, area))
  const mediumCap = Math.min(mediumLimit, pixelLimit)
  const dpr = max ? Math.min(2.5, Math.max(2, native * 1.25), pixelLimit)
    : low ? Math.min(native, 0.85, pixelLimit)
      : Math.min(adaptiveDpr, mediumCap)
  const degraded = low || (!max && (constrained || dpr < 1))
  // Supersample first. Spend spare desktop coverage samples on fine wires
  // only when the multisampled HDR buffers fit the same pixel budget.
  const useMsaa = max
    ? !constrained && !isMobile && area * dpr * dpr * 2 <= maxBudget
    : !degraded && dpr < 1.5 && dpr < pixelLimit
  const adjustDpr = useCallback((step) => {
    if (low || max) return
    setAdaptiveDpr(value => {
      const current = Math.min(value, mediumCap)
      const next = Math.min(mediumCap, Math.max(0.75, current + step))
      return next === current ? value : next
    })
  }, [low, max, mediumCap])
  const [phase, setPhase] = useState(mode)
  const request = useMemo(() => ({ quality: look.quality, degraded }), [look.quality, degraded])
  const [rendered, reveal] = useState(null)
  const ready = rendered !== null
  const pending = rendered !== request
  const readyFlags = useRef({ rig: false, david: false })

  const stageRef = useRef({
    phase: mode,
    transition: null,
    transitionCount: 0,
    degraded,
    paused: false,
    polyOpacity: mode === '2d' ? 1 : 0,
    polyReveal: mode === '2d' ? 0 : 1,
    wireOpacity: mode === '3d' ? 1 : 0,
    node3dBlend: mode === '3d' ? 1 : 0,
    nodesOpacity: mode === 'david' ? 0 : 1,
    gridOpacity: mode === '3d' ? 1 : 0,
    waterBlend: mode === 'david' ? 1 : 0,
    waterOpacity: 1,
    particlesOpacity: mode === '2d' ? 0 : 1,
    lights3d: mode === '3d' ? 1 : 0,
    lightsDavid: mode === 'david' ? 1 : 0,
    canaryInteractive: mode !== 'david',
    davidInteractive: mode === 'david',
    getCanaryNodes: null,
    getDavidNodes: null,
    canaryHit: null,
    pokeCanary: null,
    look,
    waterRendered: false,
    rigShowcase: false
  })
  stageRef.current.look = look
  stageRef.current.degraded = degraded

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

  const [rig, setRig] = useState(null)
  const handleRigReady = useCallback((ready, runtime) => {
    readyFlags.current.rig = ready
    setRig(ready ? runtime : null)
  }, [])

  const normalOwner = useDavidNormals(reducedMotion)
  const handleDavidReady = useCallback((ready) => {
    readyFlags.current.david = ready
  }, [])

  // Start the texture and leaf alongside their models instead of waiting for
  // Suspense retries. David and the leaf need Draco; neither canary does.
  useEffect(() => {
    useGLTF.preload(CANARY_URL, false)
    useGLTF.preload(RIGGED_CANARY_URL, false)
    useLoader.preload(THREE.TextureLoader, DOWN_TEXTURE_URL)
    useGLTF.preload(DAVID_URL, DRACO_URL)
    useGLTF.preload(LEAF_URL, DRACO_URL)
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

  const show3dPost = phase !== '2d'

  return (
    <StageViewport ref={wrapperRef} data-ready={ready} aria-busy={pending}>
      <StageLoading ready={ready} switching={ready && pending} bleedTop={bleedTop} />
      <Canvas
        events={stageEvents}
        frameloop={stageRef.current.paused ? 'never' : 'demand'}
        gl={{ antialias: false }}
        camera={{ manual: true, near: NEAR, far: 1000, fov: FOV_3D }}
        shadows="percentage"
        dpr={dpr}
        role="img"
        aria-label={ariaLabel}
      >
        <StormLights config={config} stageRef={stageRef} reducedMotion={reducedMotion} />
        <StudioLights stageRef={stageRef} />
        <NoirLights stageRef={stageRef} />
        <MoodLights stageRef={stageRef} reducedMotion={reducedMotion} />
        <AshRain
          isMobile={isMobile}
          degraded={degraded}
          stageRef={stageRef}
          reducedMotion={reducedMotion}
        />

        <Suspense fallback={null}>
          <PolygonalCanary stageRef={stageRef} />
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
          {pending && <FirstFrame stageRef={stageRef} readyFlags={readyFlags} request={request} reveal={reveal} />}
        </Suspense>

        {/* Decoding the statue must not block the canary or its first reflection. */}
        <Suspense fallback={null}>
          <FlightPrograms look={look}>
            <DavidStage
              normalOwner={normalOwner}
              stageRef={stageRef}
              placements={placements}
              heat={heat}
              hoveredId={davidHoveredId}
              selectedId={davidSelectedId}
              onHover={onDavidHover}
              onSelect={onDavidSelect}
              onReady={handleDavidReady}
            />
          </FlightPrograms>
        </Suspense>
        <Suspense fallback={null}>
          <FlyingCanary
            stageRef={stageRef}
            reducedMotion={reducedMotion}
            onReady={handleRigReady}
            onAnimationsChange={onAnimationsChange}
            onAnimationStateChange={onAnimationStateChange}
          />
        </Suspense>

        {rig && <FlightPrograms look={look} runtime={rig} degraded={degraded} />}
        {show3dPost && (
          <StagePost
            stageRef={stageRef}
            config={config}
            degraded={degraded}
            glitching={glitching}
            multisampling={useMsaa ? 2 : 0}
            sceneEffects={phase !== 'david'}
            low={low}
          />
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
        <StageFloor
          stageRef={stageRef} y={CANARY_FLOOR_Y} reducedMotion={reducedMotion} isMobile={isMobile} degraded={degraded}
        />
        <StageCadence
          stageRef={stageRef}
          wrapperRef={wrapperRef}
          reducedMotion={reducedMotion}
          selectedNodeId={selectedNodeId}
          glitching={glitching}
          adjustDpr={adjustDpr}
          settled={!pending}
          onSlow={onSlow}
        />
      </Canvas>
    </StageViewport>
  )
}

export { HomeStage }
