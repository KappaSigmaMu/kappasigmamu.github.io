// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useGLTF } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { HIGH_CONFIDENCE, MAX_HEAT } from '@/canary-component/home/anatomy'
import { DAVID_ORIGIN } from './davidPlacement'
import { REFLECTION_LAYER } from './StageLook'

const DAVID_URL = `${process.env.PUBLIC_URL || ''}/static/david.glb`
const LEAF_URL = `${process.env.PUBLIC_URL || ''}/static/fig-leaf.glb`
const DRACO_URL = `${process.env.PUBLIC_URL || ''}/static/draco/`

// Top of David's marble curls (measured from normalized david.glb vertices).
const DAVID_CROWN = new THREE.Vector3(-0.108, 1.992, 0.002).add(DAVID_ORIGIN)
const DAVID_CAMERA_TARGET = new THREE.Vector3(-0.03, 0.96, 0).add(DAVID_ORIGIN)
const HIGHLIGHT = '#01ffff'
const MARBLE = { color: '#e6e1d8', roughness: 0.56, metalness: 0 }

const HEAT_PARS = /* glsl */ `
  uniform vec3 uHeatA[${MAX_HEAT}];
  uniform vec3 uHeatB[${MAX_HEAT}];
  uniform vec3 uHeatO[${MAX_HEAT}];
  uniform vec4 uHeatP[${MAX_HEAT}];
  uniform int uHeatCount;
  uniform float uHeatFade;
  uniform vec3 uHeatColor;
  varying vec3 vHeatPos;
  varying vec3 vHeatNormal;
`

const HEAT_MAIN = /* glsl */ `
  float heat = 0.0;
  vec3 heatNormal = normalize(vHeatNormal);
  for (int i = 0; i < ${MAX_HEAT}; i++) {
    if (uHeatFade == 0.0 || i >= uHeatCount) break;
    vec3 ab = uHeatB[i] - uHeatA[i];
    float len = dot(ab, ab);
    float t = len < 1e-8 ? 0.0 : clamp(dot(vHeatPos - uHeatA[i], ab) / len, 0.0, 1.0);
    vec3 off = vHeatPos - (uHeatA[i] + t * ab);
    float inside = 1.0 - smoothstep(uHeatP[i].x * 0.6, uHeatP[i].x, length(off));
    float facing = smoothstep(uHeatP[i].y - 0.1, uHeatP[i].y + 0.1, dot(heatNormal, uHeatO[i]));
    float beyond = smoothstep(uHeatP[i].z - 0.01, uHeatP[i].z + 0.01, dot(off, uHeatO[i]));
    heat = max(heat, inside * facing * beyond * uHeatP[i].w);
  }
  heat *= uHeatFade;
  diffuseColor.rgb = mix(diffuseColor.rgb, uHeatColor, heat * 0.85);
`

function createMarble() {
  const vectors = () => Array.from({ length: MAX_HEAT }, () => new THREE.Vector3())
  const uniforms = {
    uHeatA: { value: vectors() },
    uHeatB: { value: vectors() },
    uHeatO: { value: vectors() },
    uHeatP: { value: Array.from({ length: MAX_HEAT }, () => new THREE.Vector4()) },
    uHeatCount: { value: 0 },
    uHeatFade: { value: 0 },
    uHeatColor: { value: new THREE.Color(HIGH_CONFIDENCE) }
  }
  const material = new THREE.MeshStandardMaterial(MARBLE)
  material.customProgramCacheKey = () => 'david-marble-v2'
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHeatPos;\nvarying vec3 vHeatNormal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHeatPos = position;\nvHeatNormal = normal;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${HEAT_PARS}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${HEAT_MAIN}`)
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uHeatColor * heat * 0.3;'
      )
  }
  return { material, uniforms }
}

function createMarkerMaterial() {
  return new THREE.MeshBasicMaterial({
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  })
}

function dress(scene, material) {
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return
    if (!object.geometry.getAttribute('normal')) object.geometry.computeVertexNormals()
    object.material = material
    object.layers.enable(REFLECTION_LAYER)
    object.raycast = () => undefined
  })
}

const FLAT = new THREE.Vector3(0, 0, 1)

// The tattoos are rigid in statue space. Upload only when their data or highlights change.
const DavidMarkers = React.memo(function DavidMarkers({ placements, material, hoveredId, selectedId }) {
  const mesh = useRef(null)
  useLayoutEffect(() => {
    const instances = mesh.current
    const marker = new THREE.Object3D()
    const axis = new THREE.Vector3()
    const color = new THREE.Color()
    placements.forEach(({ address, pos, normal, p }, index) => {
      const highlighted = address === hoveredId || address === selectedId
      const confidence = THREE.MathUtils.clamp((p - 0.15) / 0.7, 0, 1)
      axis.fromArray(normal)
      marker.position.fromArray(pos).addScaledVector(axis, 0.0015)
      marker.quaternion.setFromUnitVectors(FLAT, axis)
      marker.scale.setScalar((0.009 + 0.004 * confidence) * (highlighted ? 1.6 : 1))
      marker.updateMatrix()
      instances.setMatrixAt(index, marker.matrix)
      instances.setColorAt(index, color.set(highlighted ? HIGHLIGHT : HIGH_CONFIDENCE))
    })
    instances.instanceMatrix.needsUpdate = true
    instances.instanceColor.needsUpdate = true
    instances.computeBoundingSphere()
  }, [placements, hoveredId, selectedId])
  return (
    <instancedMesh ref={mesh} args={[undefined, material, placements.length]}>
      <circleGeometry args={[1, 24]} />
    </instancedMesh>
  )
})

const TAP_SLOP = 6
const MOUSE_REACH = 10
const TOUCH_REACH = 28
const DEPTH_WEIGHT = 60
const toCamera = new THREE.Vector3()
const projected = new THREE.Vector3()

function DavidPointer({ placements, stageRef, onHover, onSelect }) {
  const camera = useThree((state) => state.camera)
  const element = useThree((state) => state.gl.domElement)
  const marks = useMemo(
    () => placements.map(({ address, pos, normal }) => ({
      address,
      position: new THREE.Vector3(...pos).add(DAVID_ORIGIN),
      normal: new THREE.Vector3(...normal)
    })),
    [placements]
  )

  useEffect(() => {
    const pointers = new Map()
    let dragged = false
    let hovered = null

    const pick = (event) => {
      const rect = element.getBoundingClientRect()
      const reach = event.pointerType === 'mouse' ? MOUSE_REACH : TOUCH_REACH
      let best = null
      let bestScore = Infinity
      for (const { address, position, normal } of marks) {
        const distance = toCamera.copy(camera.position).sub(position).length()
        if (toCamera.dot(normal) <= 0) continue
        projected.copy(position).project(camera)
        const miss = Math.hypot(
          rect.left + (projected.x + 1) / 2 * rect.width - event.clientX,
          rect.top + (1 - projected.y) / 2 * rect.height - event.clientY
        )
        const score = miss + distance * DEPTH_WEIGHT
        if (miss <= reach && score < bestScore) {
          best = address
          bestScore = score
        }
      }
      return best
    }
    const hover = (address) => {
      if (address === hovered) return
      hovered = address
      onHover?.(address)
    }
    const onCanary = (event) => Boolean(stageRef.current.canaryHit?.(event.clientX, event.clientY, event.pointerType))
    const down = (event) => {
      if (!stageRef.current.davidInteractive) return
      dragged = pointers.size > 0
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, canary: onCanary(event) })
    }
    const move = (event) => {
      if (!stageRef.current.davidInteractive) {
        if (hovered !== null) hover(null)
        element.style.cursor = ''
        return
      }
      const start = pointers.get(event.pointerId)
      if (!start) {
        if (event.pointerType !== 'mouse') return
        // The perched canary sits on top of the head tattoos and takes the pointer first.
        const canary = onCanary(event)
        hover(canary ? null : pick(event))
        element.style.cursor = canary || hovered ? 'pointer' : ''
      } else if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > TAP_SLOP) {
        dragged = true
      }
    }
    const up = (event) => {
      const start = pointers.get(event.pointerId)
      if (!pointers.delete(event.pointerId)) return
      if (!stageRef.current.davidInteractive || dragged || event.button !== 0) return
      if (start.canary && onCanary(event)) {
        stageRef.current.pokeCanary?.()
        return
      }
      onSelect?.(pick(event))
    }
    const cancel = (event) => {
      pointers.delete(event.pointerId)
    }
    const leave = (event) => {
      if (event.pointerType !== 'mouse') return
      hover(null)
      element.style.cursor = ''
    }

    element.addEventListener('pointerdown', down)
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerup', up)
    element.addEventListener('pointercancel', cancel)
    element.addEventListener('pointerleave', leave)
    return () => {
      element.removeEventListener('pointerdown', down)
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerup', up)
      element.removeEventListener('pointercancel', cancel)
      element.removeEventListener('pointerleave', leave)
      element.style.cursor = ''
    }
  }, [camera, element, marks, stageRef, onHover, onSelect])

  useEffect(() => {
    stageRef.current.getDavidNodes = () => {
      if (!stageRef.current.davidInteractive) return []
      const rect = element.getBoundingClientRect()
      const visible = []
      camera.updateMatrixWorld()
      for (const { address, position, normal } of marks) {
        if (toCamera.copy(camera.position).sub(position).dot(normal) <= 0) continue
        projected.copy(position).project(camera)
        if (
          projected.z < -1 || projected.z > 1
          || Math.abs(projected.x) > 1 || Math.abs(projected.y) > 1
        ) continue
        const x = rect.left + ((projected.x + 1) * rect.width) / 2
        const y = rect.top + ((1 - projected.y) * rect.height) / 2
        if (x >= 0 && x <= window.innerWidth && y >= 0 && y <= window.innerHeight) {
          visible.push({ hash: address, x, y })
        }
      }
      return visible
    }
    return () => {
      stageRef.current.getDavidNodes = null
    }
  }, [camera, element, marks, stageRef])

  return null
}

function DavidStage({
  stageRef,
  placements = [],
  heat = [],
  hoveredId,
  selectedId,
  onHover,
  onSelect,
  onReady
}) {
  const { scene: davidGltf } = useGLTF(DAVID_URL, DRACO_URL)
  const { scene: leafGltf } = useGLTF(LEAF_URL, DRACO_URL)

  const davidScene = useMemo(() => davidGltf.clone(true), [davidGltf])
  const leafScene = useMemo(() => leafGltf.clone(true), [leafGltf])

  const { material: marbleMaterial, uniforms: marbleUniforms } = useMemo(
    () => createMarble(),
    []
  )
  const leafMaterial = useMemo(() => new THREE.MeshStandardMaterial(MARBLE), [])
  const markerMaterial = useMemo(() => createMarkerMaterial(), [])

  useLayoutEffect(() => {
    // Low-tier reflections reuse the leaf's plain marble, skipping the heat loop.
    marbleMaterial.userData.reflectionMaterial = leafMaterial
    dress(davidScene, marbleMaterial)
    dress(leafScene, leafMaterial)
  }, [davidScene, leafScene, marbleMaterial, leafMaterial])

  useEffect(() => {
    onReady?.(true)
    return () => onReady?.(false)
  }, [onReady])

  useEffect(() => () => {
    marbleMaterial.dispose()
    leafMaterial.dispose()
    markerMaterial.dispose()
  }, [marbleMaterial, leafMaterial, markerMaterial])

  useEffect(() => {
    if (!heat.length) return
    heat.forEach(({ a, b, o, r, cos, m, weight }, index) => {
      marbleUniforms.uHeatA.value[index].fromArray(a)
      marbleUniforms.uHeatB.value[index].fromArray(b)
      marbleUniforms.uHeatO.value[index].fromArray(o)
      marbleUniforms.uHeatP.value[index].set(r, cos, m, Math.pow(weight / heat[0].weight, 0.7))
    })
    marbleUniforms.uHeatCount.value = heat.length
  }, [heat, marbleUniforms])

  useFrame((_, delta) => {
    const s = stageRef.current
    const fade = marbleUniforms.uHeatFade
    const target = heat.length && s.davidInteractive ? 1 : 0
    if (fade.value !== target) {
      fade.value = Math.abs(target - fade.value) < 0.001
        ? target
        : THREE.MathUtils.damp(fade.value, target, 8, delta)
    }
    s.davidHeat = heat
    s.davidHeatFade = fade.value
  })

  return (
    <group position={DAVID_ORIGIN}>
      <primitive object={davidScene} />
      <primitive object={leafScene} />
      {placements.length > 0 && (
        <DavidMarkers
          placements={placements}
          material={markerMaterial}
          hoveredId={hoveredId}
          selectedId={selectedId}
        />
      )}
      <DavidPointer
        placements={placements}
        stageRef={stageRef}
        onHover={onHover}
        onSelect={onSelect}
      />
    </group>
  )
}

export { DAVID_CAMERA_TARGET, DAVID_CROWN, DAVID_URL, DRACO_URL, DavidStage, LEAF_URL }
