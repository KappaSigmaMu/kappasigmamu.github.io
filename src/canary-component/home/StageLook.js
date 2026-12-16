// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useFrame } from '@react-three/fiber'
import React, { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

// Studio rig gains on David: hemisphere, key, magenta rim, cyan rim, bounce.
const DAVID_LIGHT_GAINS = {
  gallery: [1, 1, 1, 1, 1],
  neon: [0.3, 0.4, 4.5, 4.5, 0.35],
  noir: [0.1, 1.3, 0.15, 0.15, 0]
}

const FLOOR_STYLES = { halo: 0, dots: 1 }

const FLOOR_VERTEX = /* glsl */ `
  varying vec2 vXZ;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vXZ = world.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

// Halo: sonar rings and polar spokes radiating from the bird's feet, cyan at the centre turning
// magenta outward. Dots: a hex dot lattice the same sonar pulse lights up as it passes.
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
      float rings = lineAA(r * 2.0, 1.2) * 0.32;
      float major = lineAA(r * 0.5, 1.6) * 0.3;
      float spokes = lineAA(atan(q.y, q.x) / 6.2831853 * 24.0, 1.0)
        * smoothstep(0.85, 1.4, r) * 0.13;
      alpha = max(max(rings, major), spokes) * (1.0 + pulse * 2.4) + pulse * 0.08;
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

export { DAVID_LIGHT_GAINS, HaloFloor, NoirLights }
