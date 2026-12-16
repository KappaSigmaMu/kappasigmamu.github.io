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
// The 3D floor: the lowest point of canary.glb (its toes) in world space.
const CANARY_FLOOR_Y = -0.128
const HALF_PI = Math.PI / 2

// 2D viewer palettes: surface fill, polygon line, and the member dot colour on top of them.
const PALETTES_2D = {
  paper: { fill: '#ffffff', line: '#030305', node: '#050505' },
  blueprint: { fill: '#06132b', line: '#01ffff', node: '#ffffff' },
  neon: { fill: '#050505', line: '#e6007a', node: '#01ffff' }
}
// Line width scale and strength per 2D "Lines" option.
const LINES_2D = { fine: [1, 1], bold: [1.9, 1], none: [1, 0] }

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

// Nearest surface depth (world x; the 2D camera looks along +X) over the (z, y) side profile,
// rasterized from the mesh triangles on a DEPTH_CELL grid.
const DEPTH_CELL = 0.01
const DEPTH_SLACK = 0.02

function buildFrontDepth(geometry) {
  const pos = geometry.attributes.position
  const index = geometry.index
  const triangles = index ? index.count : pos.count
  const corner = (i) => {
    const v = index ? index.getX(i) : i
    return [pos.getX(v) * CANARY_SCALE, -pos.getZ(v) * CANARY_SCALE, pos.getY(v) * CANARY_SCALE]
  }
  let minZ = Infinity
  let minY = Infinity
  let maxZ = -Infinity
  let maxY = -Infinity
  for (let i = 0; i < pos.count; i += 1) {
    const wy = -pos.getZ(i) * CANARY_SCALE
    const wz = pos.getY(i) * CANARY_SCALE
    minZ = Math.min(minZ, wz)
    maxZ = Math.max(maxZ, wz)
    minY = Math.min(minY, wy)
    maxY = Math.max(maxY, wy)
  }
  const cols = Math.ceil((maxZ - minZ) / DEPTH_CELL) + 1
  const rows = Math.ceil((maxY - minY) / DEPTH_CELL) + 1
  const depth = new Float32Array(cols * rows).fill(Infinity)

  for (let i = 0; i + 2 < triangles; i += 3) {
    const [ax, ay, az] = corner(i)
    const [bx, by, bz] = corner(i + 1)
    const [cx, cy, cz] = corner(i + 2)
    const area = (bz - az) * (cy - ay) - (cz - az) * (by - ay)
    if (Math.abs(area) < 1e-12) continue
    const c0 = Math.max(0, Math.floor((Math.min(az, bz, cz) - minZ) / DEPTH_CELL))
    const c1 = Math.min(cols - 1, Math.ceil((Math.max(az, bz, cz) - minZ) / DEPTH_CELL))
    const r0 = Math.max(0, Math.floor((Math.min(ay, by, cy) - minY) / DEPTH_CELL))
    const r1 = Math.min(rows - 1, Math.ceil((Math.max(ay, by, cy) - minY) / DEPTH_CELL))
    for (let row = r0; row <= r1; row += 1) {
      const y = minY + row * DEPTH_CELL
      for (let col = c0; col <= c1; col += 1) {
        const z = minZ + col * DEPTH_CELL
        const wa = ((bz - z) * (cy - y) - (cz - z) * (by - y)) / area
        const wb = ((cz - z) * (ay - y) - (az - z) * (cy - y)) / area
        const wc = 1 - wa - wb
        if (wa < -1e-4 || wb < -1e-4 || wc < -1e-4) continue
        const x = wa * ax + wb * bx + wc * cx
        const cell = row * cols + col
        if (x < depth[cell]) depth[cell] = x
      }
    }
  }

  // A vertex is seen when no surface lies in front of it around its cell.
  return (wx, wy, wz) => {
    const col = Math.round((wz - minZ) / DEPTH_CELL)
    const row = Math.round((wy - minY) / DEPTH_CELL)
    for (let r = Math.max(0, row - 1); r <= Math.min(rows - 1, row + 1); r += 1) {
      for (let c = Math.max(0, col - 1); c <= Math.min(cols - 1, col + 1); c += 1) {
        if (depth[r * cols + c] < wx - DEPTH_SLACK) return false
      }
    }
    return true
  }
}

// Greedy well-spaced selection among the vertices the 2D side profile (-X facing) shows, so
// black vertices never clump and none hides behind a wing or the body.
function pickSpaced2DVertices(geometry, count) {
  const positions = geometry.attributes.position
  const seen2d = buildFrontDepth(geometry)
  const candidates = []
  const seen = new Set()
  for (let i = 0; i < positions.count; i += 1) {
    // In world space (after +90deg X rotation and 0.4 scale):
    // wx = rawX * 0.4, wy = -rawZ * 0.4, wz = rawY * 0.4
    const wx = positions.getX(i) * CANARY_SCALE
    const wy = -positions.getZ(i) * CANARY_SCALE
    const wz = positions.getY(i) * CANARY_SCALE
    const key = `${Math.round(wy * 140)},${Math.round(wz * 140)}`
    if (seen.has(key) || !seen2d(wx, wy, wz)) continue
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
  uniform vec3 uFill;
  uniform vec3 uLine;
  uniform vec2 uLines;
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
    float line = (1.0 - smoothstep(0.38 * uLines.x, 1.25 * uLines.x, edgeDist)) * density * uLines.y;

    // Palette fill with crisp polygon lines (white and black by default).
    vec3 baseColor = mix(uFill, uLine, line * 0.96);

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
      uOpacity: { value: 1 },
      uFill: { value: new THREE.Color(PALETTES_2D.paper.fill) },
      uLine: { value: new THREE.Color(PALETTES_2D.paper.line) },
      uLines: { value: new THREE.Vector2(1, 1) }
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
    emissive: '#23313c',
    metalness: config.model?.metalness ?? 0.45,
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

    const { uniforms } = polyMaterial
    const palette = PALETTES_2D[s.look.palette2d]
    uniforms.uReveal.value = s.polyReveal
    uniforms.uOpacity.value = s.polyOpacity
    uniforms.uFill.value.set(palette.fill)
    uniforms.uLine.value.set(palette.line)
    uniforms.uLines.value.fromArray(LINES_2D[s.look.lines2d])
    poly.visible = s.polyOpacity > 0.005 && s.polyReveal < 0.995

    // Once loaded, the animated rig is the 3D bird; this wireframe only stands in until then.
    wireMaterial.opacity = s.wireOpacity
    wire.visible = s.wireOpacity > 0.005 && !s.rigReady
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
const nodeColor2d = new THREE.Color()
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
    // Instances draws every instance regardless of `visible`, so a hidden node shrinks to nothing
    // (not 0: Instances decomposes the matrix, and a zero scale turns it into NaN).
    if (!group.visible) {
      inst.scale.setScalar(1e-6)
      return
    }

    if (s.rigShowcase) {
      s.sampleRigNode(pos3d, group.position)
    } else {
      group.position.set(
        pos2d[0] + (pos3d[0] - pos2d[0]) * blend,
        pos2d[1] + (pos3d[1] - pos2d[1]) * blend,
        pos2d[2] + (pos3d[2] - pos2d[2]) * blend
      )
    }

    const baseScale = baseScale2d + (baseScale3d - baseScale2d) * blend
    const pulse = active ? 1.65 + Math.sin(state.clock.getElapsedTime() * 4) * 0.22 : 1
    const scaleMult = active ? pulse : hovered ? 1.85 : 1
    inst.scale.setScalar(baseScale * scaleMult * vis)

    if (active || hovered) {
      targetColor.copy(magentaColor)
    } else {
      targetColor.copy(nodeColor2d.set(PALETTES_2D[s.look.palette2d].node)).lerp(cyanColor, blend)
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
  const materialRef = useRef(null)
  const geometry = nodes.canary?.geometry ?? null
  const positions = geometry?.attributes?.position ?? null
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
    const p2d = pickSpaced2DVertices(geometry, numNodes)
    return { positions2d: p2d, positions3d: p3d }
  }, [geometry, positions, numPositions, numNodes, config.nodeSigns])

  // Flat 2D draws every node over the white canary (transparent, so it sorts after the surface
  // by renderOrder); 3D sorts them by depth again.
  useFrame(() => {
    if (materialRef.current) materialRef.current.depthTest = stageRef.current.node3dBlend > 0.5
  })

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
      <meshBasicMaterial ref={materialRef} transparent toneMapped={false} />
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

export { CANARY_FLOOR_Y, CANARY_SCALE, CANARY_URL, CanaryNodes, PolygonalCanary }
