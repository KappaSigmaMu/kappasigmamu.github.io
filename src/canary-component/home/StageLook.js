// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useFrame } from '@react-three/fiber'
import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

// Studio rig gains on David: hemisphere, key, magenta rim, cyan rim, bounce.
const DAVID_LIGHT_GAINS = {
  gallery: [1, 1, 1, 1, 1],
  neon: [0.3, 0.4, 4.5, 4.5, 0.35],
  noir: [0.1, 1.3, 0.15, 0.15, 0]
}

const FLOOR_STYLES = { circle: 0, rings: 1, square: 2, dots: 3 }

const FLOOR_VERTEX = /* glsl */ `
  varying vec2 vXZ;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vXZ = world.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

// Circle: one soft ring and glow under the bird. Rings: sonar rings and polar spokes radiating
// from the bird's feet. Square: a square grid. Dots: a hex dot lattice. All tint cyan at the
// centre turning magenta outward, and a sonar pulse lights them up as it passes.
const FLOOR_FRAGMENT = /* glsl */ `
  uniform float uOpacity;
  uniform float uTime;
  uniform float uStyle;
  uniform vec2 uCenter;
  varying vec2 vXZ;

  float lineAA(float coord, float width) {
    float d = abs(fract(coord + 0.5) - 0.5);
    return 1.0 - smoothstep(0.0, fwidth(coord) * width, d);
  }

  void main() {
    vec2 q = vXZ - uCenter;
    float r = length(q);
    float falloff = exp(-r * r / 12.0);
    vec3 cyan = vec3(0.004, 1.0, 1.0);
    vec3 magenta = vec3(0.902, 0.0, 0.478);
    vec3 tint = mix(cyan, magenta, smoothstep(0.7, 4.8, r));

    float wave = fract(uTime * 0.16);
    float offset = (r - wave * 7.0) / 0.22;
    float pulse = exp(-offset * offset) * (1.0 - wave);
    float alpha;

    if (uStyle < 0.5) {
      float ring = 1.0 - smoothstep(0.0, fwidth(r) * 1.6, abs(r - 1.15));
      float disc = exp(-r * r / 0.6) * 0.06;
      alpha = ring * 0.5 * (1.0 + pulse * 2.0) + disc + pulse * 0.1 * step(r, 1.15);
    } else if (uStyle < 1.5) {
      float rings = lineAA(r * 2.0, 1.2) * 0.32;
      float major = lineAA(r * 0.5, 1.6) * 0.3;
      float spokes = lineAA(atan(q.y, q.x) / 6.2831853 * 24.0, 1.0)
        * smoothstep(0.85, 1.4, r) * 0.13;
      alpha = max(max(rings, major), spokes) * (1.0 + pulse * 2.4) + pulse * 0.08;
    } else if (uStyle < 2.5) {
      vec2 g = q * 2.0;
      float minor = max(lineAA(g.x, 1.1), lineAA(g.y, 1.1)) * 0.26;
      float major = max(lineAA(q.x * 0.5, 1.5), lineAA(q.y * 0.5, 1.5)) * 0.3;
      alpha = max(minor, major) * (1.0 + pulse * 2.4) + pulse * 0.06;
    } else {
      vec2 p = q / 0.26;
      vec2 cell = vec2(1.0, 1.7320508);
      vec2 a = mod(p, cell) - cell * 0.5;
      vec2 b = mod(p - cell * 0.5, cell) - cell * 0.5;
      float d = length(dot(a, a) < dot(b, b) ? a : b);
      float radius = 0.045 + pulse * 0.05;
      float dots = 1.0 - smoothstep(radius, radius + fwidth(d) * 1.5, d);
      alpha = dots * (0.42 + pulse * 1.6);
    }

    float contact = exp(-r * r / 0.18) * 0.04;
    alpha = (alpha * falloff + contact) * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(mix(tint, cyan, contact), alpha);
  }
`

// The floor under the 3D canary, fading with the stage's grid opacity.
function HaloFloor({ stageRef, y, reducedMotion }) {
  const meshRef = useRef(null)
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uOpacity: { value: 0 }, uTime: { value: 0 }, uStyle: { value: 0 }, uCenter: { value: new THREE.Vector2() } },
    vertexShader: FLOOR_VERTEX,
    fragmentShader: FLOOR_FRAGMENT,
    transparent: true,
    depthWrite: false,
    toneMapped: false
  }), [])

  useEffect(() => () => material.dispose(), [material])

  useFrame((_, delta) => {
    const mesh = meshRef.current
    if (!mesh) return
    const { gridOpacity, look } = stageRef.current
    const style = FLOOR_STYLES[look.floor]
    mesh.visible = style !== undefined && gridOpacity > 0.005
    if (!mesh.visible) return
    material.uniforms.uOpacity.value = gridOpacity
    material.uniforms.uStyle.value = style
    const feet = stageRef.current.feet
    if (feet) material.uniforms.uCenter.value.copy(feet)
    // Reduced motion holds the sonar pulse out at the rim, where it no longer shows.
    material.uniforms.uTime.value = reducedMotion ? 0.95 / 0.16 : material.uniforms.uTime.value + delta
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} material={material} visible={false}>
      <planeGeometry args={[28, 28]} />
    </mesh>
  )
}

// Data-driven 3D lighting presets. Each light's intensity follows the stage's 3D light fade and
// the intensity slider; `drift` lights circle the bird, `breathe` ones pulse slowly.
const MOODS = {
  // Magenta key, cyan only as a rim from behind so the yellow plumage never mixes to green.
  neon: [
    { type: 'directional', color: '#ff2fa0', position: [-2.5, 1.5, 3], intensity: 2.6 },
    { type: 'directional', color: '#01ffff', position: [-3, 0.6, -2.2], intensity: 3 },
    { type: 'directional', color: '#ffffff', position: [3, 2, 2], intensity: 0.5 },
    { type: 'ambient', color: '#2a1030', intensity: 0.25 }
  ],
  sunset: [
    { type: 'directional', color: '#ffb347', position: [4, 0.6, 1.5], intensity: 3 },
    { type: 'directional', color: '#7b4dff', position: [-3, 2.5, -2], intensity: 1.4 },
    { type: 'hemisphere', color: '#ffcf8a', ground: '#3b1f4a', intensity: 0.5 }
  ],
  aurora: [
    { type: 'point', color: '#7fe9ff', radius: 2.2, height: 1.4, speed: 0.35, phase: 0, intensity: 6, drift: true },
    { type: 'point', color: '#9b6bff', radius: 2.4, height: 1.8, speed: 0.27, phase: 2.1, intensity: 7, drift: true },
    { type: 'point', color: '#ff4fb0', radius: 2, height: 0.9, speed: 0.31, phase: 4.2, intensity: 7, drift: true },
    { type: 'hemisphere', color: '#ffffff', ground: '#1a1030', intensity: 0.45, breathe: true }
  ],
  spotlight: [
    { type: 'spot', color: '#ffffff', position: [0.4, 4.5, 0.8], intensity: 60, angle: 0.42, penumbra: 0.55 },
    { type: 'directional', color: '#01ffff', position: [-2.5, 0.8, -3], intensity: 0.6 },
    { type: 'ambient', color: '#ffffff', intensity: 0.04 }
  ]
}

function MoodLight({ spec, mood, stageRef, reducedMotion }) {
  const ref = useRef(null)
  const { type, color, ground, position, angle, penumbra } = spec

  useLayoutEffect(() => {
    if (type === 'spot') ref.current.target.position.set(0, 0, 0)
  }, [type])

  useFrame((state) => {
    const light = ref.current
    const { lights3d, look } = stageRef.current
    const m = look.lighting === mood ? lights3d * look.lightIntensity : 0
    const t = reducedMotion ? 1 : state.clock.elapsedTime
    light.intensity = spec.intensity * m * (spec.breathe ? 0.75 + 0.25 * Math.sin(t * 0.8) : 1)
    if (spec.drift) {
      const a = spec.phase + t * spec.speed
      light.position.set(Math.cos(a) * spec.radius, spec.height + Math.sin(a * 1.7) * 0.4, Math.sin(a) * spec.radius)
    }
  })

  if (type === 'ambient') return <ambientLight ref={ref} color={color} intensity={0} />
  if (type === 'hemisphere') return <hemisphereLight ref={ref} args={[color, ground, 0]} />
  if (type === 'point') return <pointLight ref={ref} color={color} distance={8} decay={1.4} intensity={0} />
  if (type === 'spot') {
    return <spotLight ref={ref} color={color} position={position} angle={angle} penumbra={penumbra} decay={1.2} intensity={0} />
  }
  return <directionalLight ref={ref} color={color} position={position} intensity={0} />
}

function MoodLights({ stageRef, reducedMotion }) {
  return Object.entries(MOODS).flatMap(([mood, specs]) => specs.map((spec, index) => (
    <MoodLight key={`${mood}-${index}`} spec={spec} mood={mood} stageRef={stageRef} reducedMotion={reducedMotion} />
  )))
}

// Hard white key with a faint magenta rim, for the 3D "Noir" lighting.
function NoirLights({ stageRef }) {
  const keyRef = useRef(null)
  const rimRef = useRef(null)
  const fillRef = useRef(null)

  useFrame(() => {
    const { lights3d, look } = stageRef.current
    const m = look.lighting === 'noir' ? lights3d * look.lightIntensity : 0
    keyRef.current.intensity = 3.2 * m
    rimRef.current.intensity = 0.9 * m
    fillRef.current.intensity = 0.08 * m
  })

  return (
    <>
      <directionalLight ref={keyRef} position={[1.2, 5, 1.6]} intensity={0} color="#ffffff" />
      <directionalLight ref={rimRef} position={[-3, 1.2, -3.5]} intensity={0} color="#e6007a" />
      <ambientLight ref={fillRef} intensity={0} />
    </>
  )
}

export { DAVID_LIGHT_GAINS, HaloFloor, MoodLights, NoirLights }
