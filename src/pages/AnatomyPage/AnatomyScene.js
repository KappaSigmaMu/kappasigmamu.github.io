// Plain JavaScript, typed by AnatomyScene.d.ts: react-three-fiber's JSX types make the project's styled
// Bootstrap buttons too complex for TypeScript to check.
import { Instance, Instances, OrbitControls, useGLTF } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { HIGH_CONFIDENCE, LOW_CONFIDENCE, MAX_HEAT } from './anatomy'

const MODEL_URL = `${process.env.PUBLIC_URL || ''}/static/david.glb`
const LEAF_URL = `${process.env.PUBLIC_URL || ''}/static/fig-leaf.glb`
const DRACO_URL = `${process.env.PUBLIC_URL || ''}/static/draco/`
const CAMERA_TARGET = new THREE.Vector3(-0.03, 0.98, 0)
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

// Glow of the candidate patches: x = radius, y = facing cosine, z = minimum offset, w = intensity.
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

function dress(scene, material) {
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return
    // The files carry positions only: normals are cheaper to rebuild than to download.
    if (!object.geometry.getAttribute('normal')) object.geometry.computeVertexNormals()
    object.material = material
    // 400k triangles: far too slow to raycast on every pointer move.
    object.raycast = () => undefined
  })
}

function Statue({ heat }) {
  const { scene } = useGLTF(MODEL_URL, DRACO_URL)
  const { material, uniforms } = useMemo(createMarble, [])
  const active = useRef(false)

  useEffect(() => dress(scene, material), [scene, material])

  useEffect(() => () => material.dispose(), [material])

  useEffect(() => {
    active.current = heat.length > 0
    // Keep the last patches while they fade out.
    if (!heat.length) return
    heat.forEach(({ a, b, o, r, cos, m, weight }, index) => {
      uniforms.uHeatA.value[index].fromArray(a)
      uniforms.uHeatB.value[index].fromArray(b)
      uniforms.uHeatO.value[index].fromArray(o)
      // Brightness relative to the likeliest patch: the card carries the absolute confidence.
      uniforms.uHeatP.value[index].set(r, cos, m, Math.pow(weight / heat[0].weight, 0.7))
    })
    uniforms.uHeatCount.value = heat.length
  }, [heat, uniforms])

  useFrame((_, delta) => {
    const fade = uniforms.uHeatFade
    fade.value = THREE.MathUtils.damp(fade.value, active.current ? 1 : 0, 8, delta)
  })

  return <primitive object={scene} />
}

function FigLeaf() {
  const { scene } = useGLTF(LEAF_URL, DRACO_URL)
  const material = useMemo(() => new THREE.MeshStandardMaterial(MARBLE), [])

  useEffect(() => dress(scene, material), [scene, material])
  useEffect(() => () => material.dispose(), [material])

  return <primitive object={scene} />
}

const FLAT = new THREE.Vector3(0, 0, 1)

function Markers({ placements, hoveredId, selectedId }) {
  return (
    <Instances limit={Math.max(1, placements.length)} range={placements.length}>
      <circleGeometry args={[1, 24]} />
      <meshBasicMaterial toneMapped={false} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} />
      {placements.map((placement) => (
        <Marker
          key={placement.address}
          placement={placement}
          highlighted={placement.address === hoveredId || placement.address === selectedId}
        />
      ))}
    </Instances>
  )
}

function Marker({ placement: { pos, normal, p }, highlighted }) {
  const confidence = THREE.MathUtils.clamp((p - 0.15) / 0.7, 0, 1)
  // Ink lies flat on the skin.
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

// Pixels a pointer may drift and still tap, and pixels around it that still reach a mark.
const TAP_SLOP = 6
const MOUSE_REACH = 10
const TOUCH_REACH = 28
// Pixels of reach given up per unit of distance: of two marks under the pointer, the nearer one wins.
const DEPTH_WEIGHT = 60
const toCamera = new THREE.Vector3()
const projected = new THREE.Vector3()

// Mouse and touch share one path: the mark nearest the pointer on screen. The marks are a few pixels wide,
// too small for a fingertip, and the statue is too heavy to raycast.
function Pointer({ placements, onHover, onSelect }) {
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
        // Marks on the far side would answer through the marble.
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
      onHover(address)
    }
    const down = (event) => {
      // A second finger makes it a pinch.
      dragged = pointers.size > 0
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    }
    const move = (event) => {
      const start = pointers.get(event.pointerId)
      if (!start) {
        if (event.pointerType === 'mouse') hover(pick(event))
      } else if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > TAP_SLOP) {
        dragged = true
      }
    }
    const up = (event) => {
      if (pointers.delete(event.pointerId) && !dragged && event.button === 0) onSelect(pick(event))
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
  }, [camera, element, marks, onHover, onSelect])

  return null
}

const offset = new THREE.Vector3()
const spherical = new THREE.Spherical()

function Rig({ focus, autoRotate, onInteract }) {
  const controls = useRef(null)
  const azimuth = useRef(null)

  useEffect(() => {
    azimuth.current = focus ? Math.atan2(focus.normal[0], focus.normal[2]) : null
  }, [focus])

  useFrame(({ camera }, delta) => {
    if (azimuth.current === null || !controls.current) return
    spherical.setFromVector3(offset.copy(camera.position).sub(CAMERA_TARGET))
    const turn = Math.atan2(Math.sin(azimuth.current - spherical.theta), Math.cos(azimuth.current - spherical.theta))
    if (Math.abs(turn) < 0.01) {
      azimuth.current = null
      return
    }
    spherical.theta += turn * Math.min(1, delta * 5)
    camera.position.setFromSpherical(spherical).add(CAMERA_TARGET)
    controls.current.update()
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      target={CAMERA_TARGET}
      enablePan={false}
      enableDamping
      minDistance={0.9}
      maxDistance={6}
      minPolarAngle={Math.PI * 0.18}
      maxPolarAngle={Math.PI * 0.62}
      autoRotate={autoRotate}
      autoRotateSpeed={0.7}
      onStart={() => {
        azimuth.current = null
        onInteract()
      }}
    />
  )
}

function AnatomyScene({
  heat, focus, autoRotate, onInteract, ariaLabel, placements, hoveredId, selectedId, onHover, onSelect
}) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0.85, 1.06, 4.1], fov: 30, near: 0.1, far: 50 }}
      role="img"
      aria-label={ariaLabel}
    >
      <hemisphereLight args={['#ffffff', '#4a4347', 1.1]} />
      <directionalLight position={[2.5, 4, 5]} intensity={2.2} />
      <directionalLight position={[-4, 2, -3]} intensity={0.35} color={HIGH_CONFIDENCE} />
      <directionalLight position={[4, 1, -4]} intensity={0.3} color={HIGHLIGHT} />
      <Suspense fallback={null}>
        <Statue heat={heat} />
        <FigLeaf />
        <Markers placements={placements} hoveredId={hoveredId} selectedId={selectedId} />
      </Suspense>
      <Pointer placements={placements} onHover={onHover} onSelect={onSelect} />
      <Rig focus={focus} autoRotate={autoRotate} onInteract={onInteract} />
    </Canvas>
  )
}

export { AnatomyScene }
