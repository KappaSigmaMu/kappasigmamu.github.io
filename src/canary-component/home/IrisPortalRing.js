// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useFrame, useThree } from '@react-three/fiber'
import React, { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

const RING_VERTEX = /* glsl */ `
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

// Renders the tiny glowing circle portal at the exact center of the screen during
// 3D -> David (opening around David) and David -> 2D (closing back down).
const RING_FRAGMENT = /* glsl */ `
  uniform float uRadius;
  uniform float uOpacity;
  uniform vec2 uResolution;
  uniform float uTime;

  void main() {
    if (uOpacity <= 0.002 || uRadius <= 0.0005) discard;
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / max(uResolution.y, 1.0);
    float d = length(uv);
    float px = 1.0 / max(uResolution.y, 1.0);

    // Crisp hairline ring at exact portal radius + subtle Kusama cyan/magenta bloom edge.
    float rim = abs(d - uRadius);
    float crisp = 1.0 - smoothstep(px * 0.8, px * 2.4, rim);
    float halo = exp(-rim / max(px * 10.0, 0.008)) * 0.42;

    // Subtle interior brightening when the circle is tiny so the center target pops immediately.
    float smallFactor = 1.0 - smoothstep(0.03, 0.14, uRadius);
    float coreGlow = (1.0 - smoothstep(0.0, max(uRadius, 0.004), d)) * smallFactor * 0.22;

    float angle = atan(uv.y, uv.x);
    float chroma = 0.5 + 0.5 * sin(angle * 2.0 + uTime * 3.0);
    vec3 cyan = vec3(0.004, 1.0, 1.0);
    vec3 magenta = vec3(0.902, 0.0, 0.478);
    vec3 edgeColor = mix(vec3(1.0), mix(cyan, magenta, chroma), 0.35);

    float alpha = clamp((crisp * 0.95 + halo + coreGlow) * uOpacity, 0.0, 1.0);
    if (alpha < 0.003) discard;
    vec3 color = mix(edgeColor, vec3(1.0), crisp * 0.7);
    gl_FragColor = vec4(color, alpha);
  }
`

function IrisPortalRing({ stageRef }) {
  const { gl } = useThree()
  const meshRef = useRef(null)
  const drawSize = useMemo(() => new THREE.Vector2(), [])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(
      new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]),
      3
    ))
    return geo
  }, [])

  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uRadius: { value: 0 },
      uOpacity: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 }
    },
    vertexShader: RING_VERTEX,
    fragmentShader: RING_FRAGMENT,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false
  }), [])

  useEffect(() => () => {
    geometry.dispose()
    material.dispose()
  }, [geometry, material])

  useFrame((state) => {
    const s = stageRef.current
    const mesh = meshRef.current
    if (!mesh) return
    const active = s.ringOpacity > 0.002 && s.irisRadius > 0.0005 && s.irisRadius < 1.65
    mesh.visible = active
    if (!active) return
    gl.getDrawingBufferSize(drawSize)
    material.uniforms.uRadius.value = s.irisRadius
    material.uniforms.uOpacity.value = s.ringOpacity
    material.uniforms.uResolution.value.copy(drawSize)
    material.uniforms.uTime.value = state.clock.getElapsedTime()
  })

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      frustumCulled={false}
      visible={false}
      renderOrder={5}
    />
  )
}

export { IrisPortalRing }
