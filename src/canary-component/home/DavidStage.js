// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { Instance, Instances, useGLTF } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import React, { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { HIGH_CONFIDENCE, LOW_CONFIDENCE, MAX_HEAT } from '@/pages/AnatomyPage/anatomy'

const DAVID_URL = `${process.env.PUBLIC_URL || ''}/static/david.glb`
const LEAF_URL = `${process.env.PUBLIC_URL || ''}/static/fig-leaf.glb`
const DRACO_URL = `${process.env.PUBLIC_URL || ''}/static/draco/`

// Top of David's marble curls (measured from normalized david.glb vertices).
const DAVID_CROWN = new THREE.Vector3(-0.108, 1.992, 0.002)
const DAVID_CAMERA_TARGET = new THREE.Vector3(-0.03, 1.09, 0)
const HIGHLIGHT = '#01ffff'
const MARBLE = { color: '#e6e1d8', roughness: 0.56, metalness: 0 }

const IRIS_PARS = /* glsl */ `
  uniform float uIrisRadius;
  uniform vec2 uIrisResolution;
`

const IRIS_CLIP = /* glsl */ `
  if (uIrisRadius < 2.0) {
    if (uIrisRadius <= 0.0005) discard;
    vec2 irisUv = (gl_FragCoord.xy - 0.5 * uIrisResolution) / max(uIrisResolution.y, 1.0);
    if (length(irisUv) > uIrisRadius) discard;
  }
`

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
    if (i >= uHeatCount) break;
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

function createIrisMarble(irisUniforms) {
  const vectors = () => Array.from({ length: MAX_HEAT }, () => new THREE.Vector3())
  const uniforms = {
    ...irisUniforms,
    uHeatA: { value: vectors() },
    uHeatB: { value: vectors() },
    uHeatO: { value: vectors() },
    uHeatP: { value: Array.from({ length: MAX_HEAT }, () => new THREE.Vector4()) },
    uHeatCount: { value: 0 },
    uHeatFade: { value: 0 },
    uHeatColor: { value: new THREE.Color(HIGH_CONFIDENCE) }
  }
  const material = new THREE.MeshStandardMaterial(MARBLE)
  material.customProgramCacheKey = () => 'david-iris-marble-v1'
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHeatPos;\nvarying vec3 vHeatNormal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHeatPos = position;\nvHeatNormal = normal;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${IRIS_PARS}\n${HEAT_PARS}`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${IRIS_CLIP}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${HEAT_MAIN}`)
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uHeatColor * heat * 0.3;'
      )
  }
  return { material, uniforms }
}

function createIrisLeafMaterial(irisUniforms) {
  const material = new THREE.MeshStandardMaterial(MARBLE)
  material.customProgramCacheKey = () => 'david-iris-leaf-v1'
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, irisUniforms)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${IRIS_PARS}`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${IRIS_CLIP}`)
  }
  return material
}

function createIrisMarkerMaterial(irisUniforms) {
  const material = new THREE.MeshBasicMaterial({
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  })
  material.customProgramCacheKey = () => 'david-iris-markers-v1'
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, irisUniforms)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${IRIS_PARS}`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${IRIS_CLIP}`)
  }
  return material
}

function dress(scene, material) {
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return
    if (!object.geometry.getAttribute('normal')) object.geometry.computeVertexNormals()
    object.material = material
    object.raycast = () => undefined
  })
}

const FLAT = new THREE.Vector3(0, 0, 1)

function DavidMarker({ placement: { pos, normal, p }, highlighted }) {
  const confidence = THREE.MathUtils.clamp((p - 0.15) / 0.7, 0, 1)
  const [position, quaternion] = useMemo(() => {
    const normalVector = new THREE.Vector3(...normal)
    return [
      new THREE.Vector3(...pos).addScaledVector(normalVector, 0.0015),
      new THREE.Quaternion().setFromUnitVectors(FLAT, normalVector)
    ]
  }, [pos, normal])
  const color = useMemo(
    () => new THREE.Color(LOW_CONFIDENCE).lerp(new THREE.Color(HIGH_CONFIDENCE), confidence),
    [confidence]
  )

  return (
    <Instance
      position={position}
      quaternion={quaternion}
      color={highlighted ? HIGHLIGHT : color}
      scale={(0.009 + 0.004 * confidence) * (highlighted ? 1.6 : 1)}
    />
  )
}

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
      position: new THREE.Vector3(...pos),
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
      element.style.cursor = address ? 'pointer' : ''
      onHover?.(address)
    }
    const down = (event) => {
      if (!stageRef.current.davidInteractive) return
      dragged = pointers.size > 0
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    }
    const move = (event) => {
      if (!stageRef.current.davidInteractive) {
        if (hovered !== null) hover(null)
        return
      }
      const start = pointers.get(event.pointerId)
      if (!start) {
        if (event.pointerType === 'mouse') hover(pick(event))
      } else if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > TAP_SLOP) {
        dragged = true
      }
    }
    const up = (event) => {
      if (!pointers.delete(event.pointerId)) return
      if (!stageRef.current.davidInteractive) return
      if (!dragged && event.button === 0) onSelect?.(pick(event))
    }
    const cancel = (event) => {
      pointers.delete(event.pointerId)
    }
    const leave = (event) => {
      if (event.pointerType === 'mouse') hover(null)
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
  const { gl } = useThree()
  const groupRef = useRef(null)
  const activeHeat = useRef(false)
  const drawSize = useMemo(() => new THREE.Vector2(), [])

  const davidScene = useMemo(() => davidGltf.clone(true), [davidGltf])
  const leafScene = useMemo(() => leafGltf.clone(true), [leafGltf])

  const irisUniforms = useMemo(() => ({
    uIrisRadius: { value: 0 },
    uIrisResolution: { value: new THREE.Vector2(1, 1) }
  }), [])

  const { material: marbleMaterial, uniforms: marbleUniforms } = useMemo(
    () => createIrisMarble(irisUniforms),
    [irisUniforms]
  )
  const leafMaterial = useMemo(() => createIrisLeafMaterial(irisUniforms), [irisUniforms])
  const markerMaterial = useMemo(() => createIrisMarkerMaterial(irisUniforms), [irisUniforms])

  useEffect(() => {
    dress(davidScene, marbleMaterial)
    dress(leafScene, leafMaterial)
    onReady?.(true)
    return () => onReady?.(false)
  }, [davidScene, leafScene, marbleMaterial, leafMaterial, onReady])

  useEffect(() => () => {
    marbleMaterial.dispose()
    leafMaterial.dispose()
    markerMaterial.dispose()
  }, [marbleMaterial, leafMaterial, markerMaterial])

  useEffect(() => {
    activeHeat.current = heat.length > 0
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
    const group = groupRef.current
    if (!group) return

    const visible = s.irisRadius > 0.001
    group.visible = visible
    irisUniforms.uIrisRadius.value = s.irisRadius
    gl.getDrawingBufferSize(drawSize)
    irisUniforms.uIrisResolution.value.copy(drawSize)

    const fade = marbleUniforms.uHeatFade
    fade.value = THREE.MathUtils.damp(fade.value, activeHeat.current && s.davidInteractive ? 1 : 0, 8, delta)
  })

  return (
    <group ref={groupRef} visible={false}>
      <primitive object={davidScene} />
      <primitive object={leafScene} />
      {placements.length > 0 && (
        <Instances
          limit={Math.max(1, placements.length)}
          range={placements.length}
          material={markerMaterial}
        >
          <circleGeometry args={[1, 24]} />
          {placements.map((placement) => (
            <DavidMarker
              key={placement.address}
              placement={placement}
              highlighted={placement.address === hoveredId || placement.address === selectedId}
            />
          ))}
        </Instances>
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
