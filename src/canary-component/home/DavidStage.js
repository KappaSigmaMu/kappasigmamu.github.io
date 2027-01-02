// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useGLTF } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { HIGH_CONFIDENCE, MAX_HEAT } from '@/canary-component/home/anatomy'
import { requireDavidNormals } from './davidNormals'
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

const BLOCK_INDICES = 512 * 3
const JOIN_GAP = 3072 * 3

// Test local boxes against row 4 ± each clip row. The reflected camera's
// oblique near plane is already in its projection; don't normalize or divide by w.
function marbleRanges(boxes, bounds, count, m, planes, ranges) {
  // Skip planes that contain the entire statue, often all six for the main camera.
  const { min, max } = bounds
  let limit = 0
  for (let row = 0; row < 3; row++) {
    for (let sign = -1; sign <= 1; sign += 2) {
      const a = m[3] + sign * m[row]
      const b = m[7] + sign * m[row + 4]
      const c = m[11] + sign * m[row + 8]
      const d = m[15] + sign * m[row + 12]
      if (a * (a > 0 ? min.x : max.x) + b * (b > 0 ? min.y : max.y)
        + c * (c > 0 ? min.z : max.z) + d >= 0) continue
      planes[limit++] = a
      planes[limit++] = b
      planes[limit++] = c
      planes[limit++] = d
    }
  }
  if (!limit) return -1

  let used = 0
  blocks: for (let i = 0, start = 0; i < boxes.length; i += 6, start += BLOCK_INDICES) {
    for (let p = 0; p < limit; p += 4) {
      const a = planes[p]
      const b = planes[p + 1]
      const c = planes[p + 2]
      const support = a * boxes[i + (a > 0 ? 3 : 0)] + b * boxes[i + (b > 0 ? 4 : 1)]
        + c * boxes[i + (c > 0 ? 5 : 2)] + planes[p + 3]
      if (support < -0.0001) continue blocks
    }
    if (!used || start - ranges[used - 1] > JOIN_GAP) {
      if (used === ranges.length) return -1
      ranges[used] = start
      used += 2
    }
    ranges[used - 1] = Math.min(start + BLOCK_INDICES, count)
  }
  return used
}

function cullMarble(scene, material) {
  const mesh = scene.getObjectByProperty('isMesh', true)
  if (THREE.REVISION !== '187' || !mesh || mesh.isSkinnedMesh || mesh.isInstancedMesh || mesh.morphTargetInfluences) return
  const { geometry } = mesh
  const { index, attributes: { position } } = geometry
  if (!index || geometry.groups.length || index.usage !== THREE.StaticDrawUsage || position.usage !== THREE.StaticDrawUsage) return
  const indexVersion = index.version
  const positionVersion = position.version
  const boxes = new Float32Array(Math.ceil(index.count / BLOCK_INDICES) * 6)
  const bounds = new THREE.Box3()
  const planes = new Float64Array(6 * 4)
  const box = new THREE.Box3()
  const point = new THREE.Vector3()
  const clip = new THREE.Matrix4()
  const ranges = new Uint32Array(16) // Beyond eight runs prefer the single original draw.
  const before = material.onBeforeRender
  const after = mesh.onAfterRender
  const view = new THREE.BufferGeometry()
  const surfaces = [material]
  surfaces.userData = material.userData // The low-tier mirror swaps the whole material.
  const run = { start: 0, count: 0 }
  let spare = { start: 0, count: Infinity, materialIndex: 0 }
  let offset = 0

  // r187 passes the render list's group by reference, after computing modelView.
  // Submit earlier runs as explicit groups, never changing either drawRange.
  function draw(renderer, root, camera, source, object, group) {
    before.call(material, renderer, root, camera, source, object, group)
    if (object !== mesh || source !== view || mesh.material !== surfaces || root.overrideMaterial || !group ||
      camera.coordinateSystem !== THREE.WebGLCoordinateSystem || camera.reversedDepth ||
      view.drawRange.start !== 0 || view.drawRange.count !== Infinity ||
      view.index !== index || index.version !== indexVersion ||
      view.attributes.position !== position || position.version !== positionVersion) return

    clip.multiplyMatrices(camera.projectionMatrix, mesh.modelViewMatrix)
    const used = marbleRanges(boxes, bounds, index.count, clip.elements, planes, ranges)
    if (used < 0 || (used === 2 && ranges[0] === 0 && ranges[1] === index.count)) return
    for (let i = 0; i + 2 < used; i += 2) {
      run.start = ranges[i]
      run.count = ranges[i + 1] - run.start
      renderer.renderBufferDirect(camera, root, view, material, mesh, run)
    }
    // Detach the final group before narrowing it. Three skips onAfterRender
    // on error, so the geometry must already expose a full group at that point.
    if (view.groups[0] === group) {
      spare.start = 0
      spare.count = Infinity
      view.groups[0] = spare
      spare = group
    }
    group.start = used ? ranges[used - 2] : 0
    group.count = used ? ranges[used - 1] - group.start : 0
  }

  function finish(renderer, root, camera, source, surface, group) {
    // A parent pass may already have queued this group before the mirror ran.
    if (source === view && group) {
      group.start = 0
      group.count = Infinity
    }
    after.call(mesh, renderer, root, camera, source, surface, group)
  }

  function build() {
    const deadline = performance.now() + 0.5
    const end = Math.min(boxes.length, offset + 24 * 6)
    do {
      box.makeEmpty()
      const start = offset / 6 * BLOCK_INDICES
      const stop = Math.min(start + BLOCK_INDICES, index.count)
      for (let i = start; i < stop; i++) {
        box.expandByPoint(point.fromBufferAttribute(position, index.getX(i)))
      }
      bounds.union(box)
      box.min.toArray(boxes, offset)
      box.max.toArray(boxes, offset + 3)
      offset += 6
    } while (offset < end && performance.now() < deadline)

    if (offset < boxes.length) timer = setTimeout(build, 0)
    else if (mesh.geometry === geometry && geometry.index === index && geometry.attributes.position === position &&
      geometry.drawRange.start === 0 && geometry.drawRange.count === Infinity) {
      view.index = index
      view.attributes = geometry.attributes
      view.boundingBox = geometry.boundingBox
      view.boundingSphere = geometry.boundingSphere
      view.addGroup(0, Infinity, 0)
      mesh.geometry = view
      mesh.material = surfaces
      material.onBeforeRender = draw
      mesh.onAfterRender = finish
    }
  }

  let timer = setTimeout(build, 0)
  return () => {
    clearTimeout(timer)
    material.onBeforeRender = before
    mesh.onAfterRender = after
    if (mesh.geometry === view) mesh.geometry = geometry
    if (mesh.material === surfaces) mesh.material = material
    // WebGLGeometries deletes every attached buffer on disposal. Only the
    // VAOs belong to this view; the GLTF cache still owns the attributes.
    view.index = null
    view.attributes = {}
    view.dispose()
  }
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
  normalOwner,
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

  const [davidScene, leafScene] = useMemo(() => {
    requireDavidNormals(normalOwner, davidGltf, leafGltf)
    return [davidGltf.clone(true), leafGltf.clone(true)]
  }, [normalOwner, davidGltf, leafGltf])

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
    return cullMarble(davidScene, marbleMaterial)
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
