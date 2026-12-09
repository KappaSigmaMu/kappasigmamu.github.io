// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { Instance, Instances, useGLTF } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { brandPalette } from '../helpers'

const CANARY_URL = `${process.env.PUBLIC_URL || ''}/static/canary.glb`

// World-space bounds of canary.glb at scale 0.4:
// X: [-0.284, 0.284], Y: [-0.128, 0.940], Z: [-0.864, 0.872] (beak at +Z, tail at -Z)
const CANARY_SCALE = 0.4
const HALF_PI = Math.PI / 2

function clamp01(value) {
  return Math.max(0, Math.min(1, value))
}

// Deterministic pseudo-random index selection so node positions stay stable across renders.
function seededSample(indices, count) {
  const pool = [...indices]
  let seed = 0x5f3759df
  for (let i = pool.length - 1; i > 0; i -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const j = seed % (i + 1)
    const tmp = pool[i]
    pool[i] = pool[j]
    pool[j] = tmp
  }
  return pool.slice(0, Math.min(count, pool.length))
}

// Greedy well-spaced selection on the 2D side profile (-X facing) so black vertices never clump.
function pickSpaced2DVertices(positions, count) {
  const candidates = []
  const seen = new Set()
  for (let i = 0; i < positions.count; i += 1) {
    const rawX = positions.getX(i)
    const rawY = positions.getY(i)
    const rawZ = positions.getZ(i)
    // In world space (after +90deg X rotation and 0.4 scale):
    // wx = rawX * 0.4, wy = -rawZ * 0.4, wz = rawY * 0.4
    const wx = rawX * CANARY_SCALE
    const wy = -rawZ * CANARY_SCALE
    const wz = rawY * CANARY_SCALE
    // Keep vertices on the -X (front-facing for 2D profile) half.
    if (wx > 0.015) continue
    const key = `${Math.round(wy * 140)},${Math.round(wz * 140)}`
    if (seen.has(key)) continue
    seen.add(key)
    candidates.push({ index: i, wx, wy, wz })
  }

  // Sort deterministically by Z then Y, then run farthest-point sampling for crisp distribution.
  candidates.sort((a, b) => a.wz - b.wz || a.wy - b.wy)
  if (candidates.length <= count) return candidates.map((c) => [c.wx - 0.008, c.wy, c.wz])

  const picked = []
  const minDist = new Float32Array(candidates.length).fill(Infinity)
  let current = Math.floor(candidates.length * 0.5)
  for (let k = 0; k < count; k += 1) {
    const c = candidates[current]
    picked.push([c.wx - 0.008, c.wy, c.wz])
    minDist[current] = -1
    let farthestIdx = 0
    let farthestDist = -1
    for (let i = 0; i < candidates.length; i += 1) {
      if (minDist[i] < 0) continue
      const o = candidates[i]
      const d = (o.wy - c.wy) * (o.wy - c.wy) + (o.wz - c.wz) * (o.wz - c.wz)
      if (d < minDist[i]) minDist[i] = d
      if (minDist[i] > farthestDist) {
        farthestDist = minDist[i]
        farthestIdx = i
      }
    }
    current = farthestIdx
  }
  return picked
}

function buildPolygonalGeometry(sourceGeometry) {
  const geometry = sourceGeometry.index ? sourceGeometry.toNonIndexed() : sourceGeometry.clone()
  geometry.computeVertexNormals()
  geometry.computeBoundingBox()
  const pos = geometry.attributes.position
  const count = pos.count
  const barycentric = new Float32Array(count * 3)
  const arrival = new Float32Array(count)
  const tint = new Float32Array(count)

  const { min, max } = geometry.boundingBox
  const size = new THREE.Vector3().subVectors(max, min)
  const depth = Math.max(size.y, 0.001)

  // Seed scan sweep from beak (+Y in local mesh space before +90 X rot) and chest outward.
  const seeds = [
    new THREE.Vector3(0, max.y * 0.92, min.z * 0.7),
    new THREE.Vector3(-size.x * 0.3, min.y + size.y * 0.55, min.z + size.z * 0.45),
    new THREE.Vector3(size.x * 0.3, min.y + size.y * 0.55, min.z + size.z * 0.45),
    new THREE.Vector3(0, min.y + size.y * 0.2, min.z + size.z * 0.5)
  ]

  const p = new THREE.Vector3()
  let earliest = Infinity
  let latest = -Infinity

  for (let i = 0; i < count; i += 1) {
    const corner = i % 3
    barycentric[i * 3 + corner] = 1
    p.fromBufferAttribute(pos, i)
    let dist = Infinity
    for (let s = 0; s < seeds.length; s += 1) {
      dist = Math.min(dist, p.distanceTo(seeds[s]) / depth + s * 0.04)
    }
    const noise = Math.sin(p.x / depth * 22 + p.y / depth * 17)
      * Math.cos(p.z / depth * 19 - p.y / depth * 11) * 0.025
    arrival[i] = dist + noise
    earliest = Math.min(earliest, arrival[i])
    latest = Math.max(latest, arrival[i])

    const nx = (p.x - min.x) / depth
    const ny = (p.y - min.y) / depth
    const nz = (p.z - min.z) / depth
    tint[i] = 0.5 + 0.5 * Math.sin(nx * 19 + ny * 13) * Math.cos(nz * 15 - ny * 8)
  }

  const span = Math.max(latest - earliest, 0.001)
  for (let i = 0; i < count; i += 1) {
    arrival[i] = 0.06 + ((arrival[i] - earliest) / span) * 0.76
  }

  geometry.setAttribute('barycentric', new THREE.BufferAttribute(barycentric, 3))
  geometry.setAttribute('scanArrival', new THREE.BufferAttribute(arrival, 1))
  geometry.setAttribute('scanTint', new THREE.BufferAttribute(tint, 1))
  return geometry
}

const POLY_VERTEX_SHADER = /* glsl */ `
  attribute vec3 barycentric;
  attribute float scanArrival;
  attribute float scanTint;
  varying vec3 vBarycentric;
  varying float vScanArrival;
  varying float vScanTint;
  varying vec3 vViewPos;

  void main() {
    vBarycentric = barycentric;
    vScanArrival = scanArrival;
    vScanTint = scanTint;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPos = mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`

// Pure white 2D polygonal surface with crisp anti-aliased black triangle lines.
// As uReveal sweeps 0 -> 1, a Kusama cyan/magenta scan front dissolves the white fill
// into the 3D wireframe underneath.
const POLY_FRAGMENT_SHADER = /* glsl */ `
  uniform float uReveal;
  uniform float uOpacity;
  varying vec3 vBarycentric;
  varying float vScanArrival;
  varying float vScanTint;
  varying vec3 vViewPos;

  void main() {
    if (uOpacity <= 0.003) discard;

    float sweep = uReveal * 1.15;
    float dist = sweep - vScanArrival;

    // Behind the scan wave the solid 2D white surface dissolves cleanly away.
    float dissolved = smoothstep(0.02, 0.12, dist);
    if (uReveal > 0.001 && dissolved > 0.99) discard;

    // Anti-aliased screen-space barycentric polygon lines (adapted from cinematicScan.js).
    vec3 grad = sqrt(dFdx(vBarycentric) * dFdx(vBarycentric) + dFdy(vBarycentric) * dFdy(vBarycentric));
    vec3 altitude = 1.0 / max(grad, vec3(0.00001));
    vec3 pixels = vBarycentric * altitude;
    float spacing = min(altitude.x, min(altitude.y, altitude.z));

    vec3 faceNormal = normalize(cross(dFdx(vViewPos), dFdy(vViewPos)));
    float facing = abs(dot(faceNormal, normalize(vViewPos)));
    float contour = 1.0 - smoothstep(0.06, 0.26, facing);

    // Thin dense micro-triangles (claws/beak tip) so the white canary stays crisp and graphic.
    float density = mix(smoothstep(2.0, 5.8, spacing), 0.78, contour);
    float edgeDist = min(pixels.x, min(pixels.y, pixels.z));
    float line = (1.0 - smoothstep(0.38, 1.25, edgeDist)) * density;

    // Pure white fill with crisp black polygon lines.
    vec3 baseColor = mix(vec3(1.0), vec3(0.01, 0.01, 0.02), line * 0.96);

    // Glowing cyan/magenta scan front during 2D <-> 3D transition.
    float scanActive = smoothstep(0.0, 0.05, uReveal) * (1.0 - smoothstep(0.92, 1.0, uReveal));
    float front = exp(-(dist * dist) / (0.065 * 0.065)) * scanActive;
    vec3 cyan = vec3(0.004, 1.0, 1.0);
    vec3 magenta = vec3(0.902, 0.0, 0.478);
    vec3 frontColor = mix(cyan, magenta, step(0.5, vScanTint));

    vec3 color = mix(baseColor, frontColor * 1.35, clamp(front * (0.45 + line * 0.85), 0.0, 1.0));
    float alpha = (1.0 - dissolved) * uOpacity;
    alpha = max(alpha, front * (0.35 + line * 0.65) * uOpacity);
    if (alpha < 0.005) discard;

    gl_FragColor = vec4(color, alpha);
  }
`

function PolygonalCanary({ stageRef, config }) {
  const { nodes } = useGLTF(CANARY_URL)
  const polyMeshRef = useRef(null)
  const wireMeshRef = useRef(null)

  const polyGeometry = useMemo(() => buildPolygonalGeometry(nodes.canary.geometry), [nodes.canary.geometry])
  const polyMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uReveal: { value: 0 },
      uOpacity: { value: 1 }
    },
    vertexShader: POLY_VERTEX_SHADER,
    fragmentShader: POLY_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: true,
    side: THREE.FrontSide,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1
  }), [])

  const wireMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    wireframe: true,
    metalness: config.model?.metalness ?? 0.8,
    roughness: Math.min(config.model?.roughness ?? 0.2, 1),
    color: new THREE.Color(brandPalette[config.model?.color ?? 'white']),
    transparent: true,
    opacity: 0
  }), [config.model])

  useEffect(() => () => {
    polyGeometry.dispose()
    polyMaterial.dispose()
    wireMaterial.dispose()
  }, [polyGeometry, polyMaterial, wireMaterial])

  useFrame(() => {
    const s = stageRef.current
    const poly = polyMeshRef.current
    const wire = wireMeshRef.current
    if (!poly || !wire) return

    polyMaterial.uniforms.uReveal.value = s.polyReveal
    polyMaterial.uniforms.uOpacity.value = s.polyOpacity
    poly.visible = s.polyOpacity > 0.005 && s.polyReveal < 0.995

    wireMaterial.opacity = s.wireOpacity
    wire.visible = s.wireOpacity > 0.005
  })

  return (
    <group scale={CANARY_SCALE} rotation={[HALF_PI, 0, 0]}>
      <mesh ref={polyMeshRef} geometry={polyGeometry} material={polyMaterial} renderOrder={2} />
      <mesh
        ref={wireMeshRef}
        geometry={nodes.canary.geometry}
        material={wireMaterial}
        castShadow
        receiveShadow
        renderOrder={1}
      />
    </group>
  )
}

const tempColor = new THREE.Color()
const targetColor = new THREE.Color()
const blackColor = new THREE.Color('#050505')
const cyanColor = new THREE.Color(brandPalette.ciano)
const magentaColor = new THREE.Color(brandPalette.magenta)

function CanaryNode({
  nodeId,
  pos2d,
  pos3d,
  active,
  stageRef,
  onNodeSelect,
  onNodeHover,
  gesture,
  nodeRefs,
  hitGeometry,
  hitMaterial,
  nodeScale
}) {
  const groupRef = useRef(null)
  const instRef = useRef(null)
  const [hovered, setHover] = useState(false)
  const baseScale3d = THREE.MathUtils.lerp(
    THREE.MathUtils.lerp(nodeScale, 1, nodeScale),
    1,
    nodeScale
  )
  // Crisp vertex dot size on the flat white 2D polygonal canary.
  const baseScale2d = baseScale3d * 1.15

  useFrame((state) => {
    const s = stageRef.current
    const group = groupRef.current
    const inst = instRef.current
    if (!group || !inst) return

    const blend = clamp01(s.node3dBlend)
    const vis = clamp01(s.nodesOpacity)
    group.visible = vis > 0.01
    if (!group.visible) return

    group.position.set(
      pos2d[0] + (pos3d[0] - pos2d[0]) * blend,
      pos2d[1] + (pos3d[1] - pos2d[1]) * blend,
      pos2d[2] + (pos3d[2] - pos2d[2]) * blend
    )

    const baseScale = baseScale2d + (baseScale3d - baseScale2d) * blend
    const pulse = active ? 1.65 + Math.sin(state.clock.getElapsedTime() * 4) * 0.22 : 1
    const scaleMult = active ? pulse : hovered ? 1.85 : 1
    inst.scale.setScalar(baseScale * scaleMult * vis)

    if (active || hovered) {
      targetColor.copy(magentaColor)
    } else {
      targetColor.copy(blackColor).lerp(cyanColor, blend)
    }
    inst.color.lerp(targetColor, active || hovered ? 0.85 : 0.25)
  })

  return (
    <group
      ref={(node) => {
        groupRef.current = node
        if (node) nodeRefs.set(nodeId, node)
        else nodeRefs.delete(nodeId)
      }}
      position={pos2d}
    >
      <Instance ref={instRef} scale={baseScale2d} />
      <mesh
        geometry={hitGeometry}
        material={hitMaterial}
        scale={baseScale3d * 1.15}
        onPointerOver={(e) => {
          if (!stageRef.current.canaryInteractive) return
          if (e.pointerType !== 'mouse' || gesture.pointers.size) return
          e.stopPropagation()
          setHover(true)
          onNodeHover?.(nodeId)
        }}
        onPointerOut={(e) => {
          if (e.pointerType !== 'mouse') return
          setHover(false)
          if (stageRef.current.canaryInteractive) onNodeHover?.(null)
        }}
        onPointerUp={(e) => {
          if (!stageRef.current.canaryInteractive) return
          e.stopPropagation()
          if (!gesture.isTap(e)) return
          gesture.hit = true
          onNodeSelect?.(nodeId)
        }}
      />
    </group>
  )
}

function CanaryNodes({
  nodesData = [],
  selectedNodeId,
  onNodeSelect,
  onNodeHover,
  gesture,
  stageRef,
  config
}) {
  const { nodes } = useGLTF(CANARY_URL)
  const { camera, gl } = useThree()
  const nodeRefs = useMemo(() => new Map(), [])
  const positions = nodes.canary?.geometry?.attributes?.position ?? null
  const numPositions = positions?.count ?? 0
  const numNodes = numPositions ? nodesData.length : 0

  const { positions2d, positions3d } = useMemo(() => {
    if (!positions || !numNodes) return { positions2d: [], positions3d: [] }
    const allIndices = Array.from({ length: numPositions }, (_, i) => i)
    const sampled3d = seededSample(allIndices, numNodes)
    const signs = config.nodeSigns ?? [1, 1, -1]
    const p3d = sampled3d.map((i) => [
      positions.getX(i) * signs[0] * CANARY_SCALE,
      positions.getZ(i) * signs[2] * CANARY_SCALE,
      positions.getY(i) * signs[1] * CANARY_SCALE
    ])
    const p2d = pickSpaced2DVertices(positions, numNodes)
    return { positions2d: p2d, positions3d: p3d }
  }, [positions, numPositions, numNodes, config.nodeSigns])

  const hitGeometry = useMemo(() => new THREE.SphereGeometry(0.14, 8, 8), [])
  const hitMaterial = useMemo(() => new THREE.MeshBasicMaterial({ visible: false }), [])

  useEffect(() => () => {
    hitGeometry.dispose()
    hitMaterial.dispose()
  }, [hitGeometry, hitMaterial])

  useEffect(() => {
    const projected = new THREE.Vector3()
    const getNodes = () => {
      if (!stageRef.current.canaryInteractive) return []
      const rect = gl.domElement.getBoundingClientRect()
      const visibleNodes = []
      camera.updateMatrixWorld()
      nodeRefs.forEach((node, hash) => {
        if (!node.visible) return
        node.getWorldPosition(projected)
        projected.project(camera)
        if (
          projected.z < -1 || projected.z > 1
          || Math.abs(projected.x) > 1 || Math.abs(projected.y) > 1
        ) return
        const x = rect.left + ((projected.x + 1) * rect.width) / 2
        const y = rect.top + ((1 - projected.y) * rect.height) / 2
        if (x >= 0 && x <= window.innerWidth && y >= 0 && y <= window.innerHeight) {
          visibleNodes.push({ hash, x, y })
        }
      })
      return visibleNodes
    }
    stageRef.current.getCanaryNodes = getNodes
    return () => {
      if (stageRef.current.getCanaryNodes === getNodes) stageRef.current.getCanaryNodes = null
    }
  }, [camera, gl, nodeRefs, stageRef])

  return (
    <Instances key={numNodes} limit={Math.max(1, numNodes)} range={numNodes} renderOrder={4}>
      <meshBasicMaterial toneMapped={false} />
      <sphereGeometry args={[0.04, 14, 14]} />
      {numNodes > 0 && nodesData.map((node, i) => (
        <CanaryNode
          key={node.hash}
          nodeId={node.hash}
          pos2d={positions2d[i % positions2d.length]}
          pos3d={positions3d[i % positions3d.length]}
          active={selectedNodeId === node.hash}
          stageRef={stageRef}
          onNodeSelect={onNodeSelect}
          onNodeHover={onNodeHover}
          gesture={gesture}
          nodeRefs={nodeRefs}
          hitGeometry={hitGeometry}
          hitMaterial={hitMaterial}
          nodeScale={config.nodeScale ?? 0.12}
        />
      ))}
    </Instances>
  )
}

export { CANARY_URL, CanaryNodes, PolygonalCanary }
