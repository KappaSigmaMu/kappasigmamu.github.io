// @ts-nocheck
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useFrame } from '@react-three/fiber'
import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { DAVID_ORIGIN } from './davidPlacement'

// Studio rig gains on David: hemisphere, key, magenta rim, cyan rim, bounce.
const DAVID_LIGHT_GAINS = {
  gallery: [1, 1, 1, 1, 1],
  neon: [0.3, 0.4, 4.5, 4.5, 0.35],
  noir: [0.1, 1.3, 0.15, 0.15, 0]
}

const FLOOR_STYLES = { rings: 1, square: 2, dots: 3 }

const FLOOR_VERTEX = /* glsl */ `
  varying vec2 vXZ;
  void main() {
    vXZ = vec2(position.x, -position.y);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

// The grids share a sonar pulse and fade from cyan to magenta.
const FLOOR_FRAGMENT = /* glsl */ `
  uniform float uOpacity;
  uniform float uTime;
  uniform float uStyle;
  varying vec2 vXZ;

  float lineAA(float coord, float width) {
    float d = abs(fract(coord + 0.5) - 0.5);
    return 1.0 - smoothstep(0.0, fwidth(coord) * width, d);
  }

  void main() {
    vec2 q = vXZ;
    float r = length(q);
    float falloff = exp(-r * r / 12.0);
    vec3 cyan = vec3(0.004, 1.0, 1.0);
    vec3 magenta = vec3(0.902, 0.0, 0.478);
    vec3 tint = mix(cyan, magenta, smoothstep(0.7, 4.8, r));

    float wave = fract(uTime * 0.16);
    float offset = (r - wave * 7.0) / 0.22;
    float pulse = exp(-offset * offset) * (1.0 - wave);
    float alpha;

    if (uStyle < 1.5) {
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

    alpha = (alpha * falloff + 0.016 * exp(-r * r / 1.5)) * uOpacity;
    gl_FragColor = vec4(tint, alpha);
  }
`

const REFLECTION_LAYER = 1

// three.js shades every visible light per fragment, even at zero intensity. Hiding dark lights
// takes them out of the shaders; at about 25 mounted lights that is most of the GPU time.
function setLight(light, intensity) {
  light.intensity = intensity
  light.visible = intensity > 0
}
const KEY_SHADOW = {
  'shadow-camera-left': -1.8, 'shadow-camera-right': 1.8,
  'shadow-camera-top': 1.8, 'shadow-camera-bottom': -1.8,
  'shadow-camera-far': 12, 'shadow-intensity': 0.75
}

// Integer wave vectors give a seamless tile. RG stores slopes, B the height field used for mist.
function rippleTexture() {
  const size = 128
  const data = new Uint8Array(size * size * 4)
  const waves = [[3, 1], [-1, 4], [5, -4], [-5, -7], [2, 11], [-14, 3], [16, 13], [7, -21]]
  for (let i = 0; i < size * size; i++) {
    let dx = 0
    let dz = 0
    let height = 0
    for (let j = 0; j < waves.length; j++) {
      const [x, z] = waves[j]
      const phase = (x * (i % size) + z * Math.floor(i / size)) * (2 * Math.PI / size) + j * j
      const slope = Math.cos(phase) / Math.sqrt(x * x + z * z)
      dx += x * slope
      dz += z * slope
      height += Math.sin(phase)
    }
    data[i * 4] = 128 + 20 * dx
    data[i * 4 + 1] = 128 + 20 * dz
    data[i * 4 + 2] = 128 + 15 * height
    data[i * 4 + 3] = 255
  }
  const texture = new THREE.DataTexture(data, size, size)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

const RIPPLE_DURATION = 3.8

const WATER_SHADER = {
  name: 'CanaryWater',
  uniforms: {
    ...Reflector.ReflectorShader.uniforms,
    uTime: { value: 0 }, uOpacity: { value: 0 }, uNormal: { value: null },
    uDepth: { value: null }, uWorldFromClip: { value: new THREE.Matrix4() },
    uPedestal: { value: DAVID_ORIGIN },
    uRimColor: { value: new THREE.Color() },
    uDrops: { value: null }
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    uniform vec3 uPedestal;
    varying vec4 vReflection;
    varying vec3 vWorld;
    varying vec3 vXZ;
    varying vec2 vMirrorScale;
    void main() {
      // The 14-degree paper camera pulls back as the viewport narrows. The
      // 30/35-degree statue and orbit cameras keep the original footprint.
      float paper = smoothstep(3.8, 8.0, projectionMatrix[1][1]);
      float reach = max(1.0, length(cameraPosition.xz) / 7.2);
      float extent = mix(1.0, reach, paper);
      vMirrorScale = vec2(1.0 / extent, mix(1.0, 0.34 / reach, paper));
      // One continuous patch follows the corridor between the two landings.
      // Keep its projection in the reflector's local XY, even at the far end.
      vec2 route = uPedestal.xz - modelMatrix[3].xz;
      float halfLength = 0.5 * length(route);
      vec2 axis = route / (2.0 * halfLength);
      vec2 patchSize = vec2(halfLength, 0.0) + 8.0 * extent;
      vXZ = vec3(position.xy * (patchSize / 40.0), halfLength);
      vec2 offset = route * 0.5 + axis * vXZ.x + vec2(axis.y, -axis.x) * vXZ.y;
      vec4 plane = vec4(offset.x, -offset.y, 0.0, 1.0);
      vWorld = (modelMatrix * plane).xyz;
      vReflection = textureMatrix * plane;
      gl_Position = projectionMatrix * modelViewMatrix * plane;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform sampler2D uNormal;
    uniform float uTime;
    uniform float uOpacity;
    uniform vec3 uRimColor;
    uniform mat4 textureMatrix;
    #ifndef LOW_WATER
      uniform sampler2D uDepth;
      uniform mat4 uWorldFromClip;
    #endif
    uniform vec4 uDrops[4];
    uniform vec3 uFeet[2];
    varying vec4 vReflection;
    varying vec3 vWorld;
    varying vec3 vXZ;
    varying vec2 vMirrorScale;

    // A dispersing packet: the short waves trail the leading edge, then die away.
    vec2 ring(vec4 drop) {
      float age = uTime - drop.z;
      if (drop.w == 0.0 || age <= 0.0 || age >= ${RIPPLE_DURATION}) return vec2(0.0);
      vec2 delta = vWorld.xz - drop.xy;
      float dist = length(delta);
      float offset = dist - 0.39 * age;
      float width = 0.095 + 0.045 * age;
      float band = offset / width;
      float envelope = exp(-band * band - 1.7 * dist - 0.45 * age);
      float amplitude = smoothstep(0.0, 0.13, age) * (1.0 - smoothstep(0.65, ${RIPPLE_DURATION}, age));
      float phase = offset * (50.0 - 18.0 * offset);
      // Fade subpixel crests before their reflected highlights start to flicker.
      float resolved = 1.0 - smoothstep(1.0, 3.1, fwidth(phase));
      return delta / max(dist, 0.045) * cos(phase) * envelope * amplitude * resolved * drop.w;
    }

    // Filter radiance and coverage together. The transparent target already
    // contains coverage-weighted RGB, including along the feather tips.
    vec4 reflection(vec2 uv, float roughness) {
      #ifdef LOW_WATER
        return textureLod(tDiffuse, uv, 0.85 * roughness);
      #elif defined(MAX_WATER)
        // Resolve the projected pixel even at a sharp contact. Ripple compression
        // can span several mirror texels, independent of the capture scale.
        vec2 size = vec2(textureSize(tDiffuse, 0));
        vec2 dx = dFdx(uv) * size;
        vec2 dy = dFdy(uv) * size;
        float footprint = max(dot(dx, dx), dot(dy, dy));
        float lod = max(0.0, 0.5 * log2(max(1.0, footprint)) - 0.35);
        // Keep a narrow core across feather barbs. Only the long axis of the
        // reflection spreads appreciably with the depth-derived optical path.
        vec2 radius = vec2(0.38, 0.38) + vec2(0.18, 0.72) * roughness;
        vec2 tap = min(radius, (size - 1.0) * vec2(0.5, 0.25)) / size;
        vec2 bounds = min(vec2(0.5), vec2(0.5) / size + tap * vec2(1.0, 2.0));
        uv = clamp(uv, bounds, 1.0 - bounds);
        vec4 core = textureLod(tDiffuse, uv, lod);
        vec4 inner = textureLod(tDiffuse, uv + tap, lod)
                   + textureLod(tDiffuse, uv - tap, lod);
        tap.x = -tap.x;
        inner += textureLod(tDiffuse, uv + tap, lod)
               + textureLod(tDiffuse, uv - tap, lod);
        vec2 tail = vec2(0.0, 2.0 * tap.y);
        vec4 outer = textureLod(tDiffuse, uv + tail, lod)
                   + textureLod(tDiffuse, uv - tail, lod);
        return mix(mix(core, 0.25 * inner, 0.44 + 0.14 * roughness),
                   0.5 * outer, 0.14 * roughness);
      #else
        vec4 center = textureLod(tDiffuse, uv, 0.65 * roughness);
        if (roughness < 0.02) return center;
        vec2 stepUV = vec2(0.8, 1.35) * roughness / vec2(textureSize(tDiffuse, 0));
        float lod = 1.4 * roughness;
        vec4 sides = textureLod(tDiffuse, uv + stepUV, lod)
                   + textureLod(tDiffuse, uv - stepUV, lod);
        stepUV.x = -stepUV.x;
        sides += textureLod(tDiffuse, uv + stepUV, lod)
               + textureLod(tDiffuse, uv - stepUV, lod);
        return mix(center, 0.25 * sides, 0.56 * roughness);
      #endif
    }

    void main() {
      float radius = length(vec2(max(0.0, abs(vXZ.x) - vXZ.z), vXZ.y));
      float fade = 1.0 - smoothstep(1.4, 7.5, radius);
      float mirrorFade = 1.0 - smoothstep(1.4, 7.5, radius * vMirrorScale.x);
      if (mirrorFade <= 0.0) discard;
      vec3 view = normalize(cameraPosition - vWorld);
      vec2 p = vWorld.xz * 0.56;
      vec2 rings = ring(uDrops[0]) + ring(uDrops[1]) + ring(uDrops[2]) + ring(uDrops[3]);
      // Limit constructive interference between overlapping footfalls smoothly.
      rings *= inversesqrt(1.0 + 100.0 * dot(rings, rings));
      vec2 slope = (texture2D(uNormal, p).rg - 0.5) * 0.018 + rings;
      vec3 normal = normalize(vec3(slope.x, 1.0, slope.y));
      float cosine = clamp(dot(normal, view), 0.0, 1.0);
      float fresnel = 0.02 + 0.98 * pow(1.0 - cosine, 5.0);

      // Only contact waves deflect rays. Project the displacement in the plane's
      // own basis, so orbit, camera roll and asymmetric frusta stay registered.
      float foot = min(distance(vWorld, uFeet[0]), distance(vWorld, uFeet[1]));
      float freeWater = smoothstep(0.13, 0.38, foot);
      vec2 offset = rings * freeWater * 0.32;
      vec4 projected = vReflection + textureMatrix * vec4(offset.x, -offset.y, 0.0, 0.0);
      vec2 uv = projected.xy / max(projected.w, 0.0001);
      vec2 edge = min(uv, 1.0 - uv);
      float inFrame = smoothstep(0.0, 0.005, min(edge.x, edge.y));
      float path = max(0.0, foot * vMirrorScale.y - 0.12);
      #ifndef LOW_WATER
        // Oblique clipping changes the depth row. Unproject the actual skinned
        // surface rather than estimating its height from conventional near/far.
        float depth = texture2D(uDepth, uv).r;
        if (depth < 1.0) {
          vec4 hit = uWorldFromClip * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
          float height = max(0.0, hit.y / max(hit.w, 0.00001) - vWorld.y);
          path = height * vMirrorScale.y / max(view.y, 0.18 * vMirrorScale.y);
        }
      #endif
      float roughness = smoothstep(0.075, 1.85, path);
      float strength = mix(0.48 + 0.16 * exp(-path * 7.0), 0.86, fresnel);
      vec4 mirror = reflection(uv, roughness) * (inFrame * strength * exp(-0.27 * path));
      vec4 water = mirror * mirrorFade;
      vec2 ray = view.xz / max(0.1, view.y);
      float mist = texture2D(uNormal, p * 0.095 + ray * 0.004).b;
      if (fade > 0.0) {
        vec3 sheen = (vec3(0.28, 0.65, 0.86) + 0.35 * uRimColor) * length(rings) * (0.42 + fresnel);

        // Keep highlights additive: bright rims must not turn clear water opaque.
        float film = (0.055 + 0.045 * fresnel) * (1.0 - mirror.a);
        vec3 sky = vec3(0.08, 0.18, 0.26) + 0.06 * uRimColor;
        water += vec4(sheen + sky * film * (0.72 + mist * mist), film) * fade;
      }
      if (water.a <= 0.0) discard;
      gl_FragColor = vec4(water.rgb / water.a, water.a * uOpacity);
      #include <colorspace_fragment>
    }
  `
}

const FLOOR_QUALITY = {
  low: {
    pixels: 512 * 384, scale: 1, shadowSize: 128, blur: 1.2,
    active: 0.032, idle: 0.08, david: 0.16, orbit: 0.05
  },
  medium: {
    pixels: 1024 * 768, scale: 1, shadowSize: 384, blur: 3,
    active: 0, idle: 0.04, david: 0.1, orbit: 0.032
  },
  max: {
    pixels: 2560 * 1440, scale: 1.5, shadowSize: 768, blur: 4,
    active: 0, idle: 0, david: 0.032, orbit: 0
  }
}

function makeWater(tier, contacts, normal, mobileMax) {
  const low = tier === FLOOR_QUALITY.low
  const max = tier === FLOOR_QUALITY.max
  // RGBA16F with mips and depth: about 25 MiB on mobile, 52 MiB on desktop.
  const pixels = mobileMax ? 1536 * 1152 : tier.pixels
  const maxEdge = max && !mobileMax ? 3072 : 2048
  // Bound the expanded paper footprint at the narrowest supported aspect (0.35).
  const mirror = new Reflector(new THREE.PlaneGeometry(80, 80), {
    textureWidth: 1, textureHeight: 1,
    // MSAA here cost ~10 ms per update on an M2; the mip blur already smooths the edges.
    multisample: 0, shader: WATER_SHADER
  })
  const { material } = mirror
  material.uniforms.uNormal.value = normal
  material.uniforms.uFeet = contacts
  material.transparent = true
  material.depthWrite = false
  mirror.visible = false
  if (low) material.defines.LOW_WATER = 1
  if (max) material.defines.MAX_WATER = 1
  const target = mirror.getRenderTarget()
  if (!low) {
    const depthType = max ? THREE.FloatType : THREE.UnsignedIntType
    target.depthTexture = new THREE.DepthTexture(target.width, target.height, depthType)
    material.uniforms.uDepth.value = target.depthTexture
  }
  const { texture } = target
  texture.magFilter = THREE.LinearFilter
  texture.generateMipmaps = true
  texture.minFilter = THREE.LinearMipmapLinearFilter

  const world = new THREE.Matrix4()
  const projection = new THREE.Matrix4()
  const plane = new THREE.Matrix4()
  let bufferWidth = 0
  let bufferHeight = 0
  mirror.lastCapture = -1
  const meshes = []
  const originals = []
  const shells = []
  const collect = object => {
    if (object.isLight) {
      object.layers.enable(REFLECTION_LAYER)
    } else if (object.isMesh && object.layers.isEnabled(REFLECTION_LAYER)) {
      mirror.facetUniforms ??= object.material.userData?.facetUniforms
      if (!low) return
      if (object.name.startsWith('contour-plumage-')) shells.push(object)
      else meshes.push(object)
    }
  }
  mirror.bindRig = scene => {
    mirror.facetUniforms = null
    meshes.length = shells.length = 0
    scene.traverse(collect)
    originals.length = meshes.length
  }
  const render = mirror.onBeforeRender
  mirror.onBeforeRender = (renderer, scene, camera) => {
    if (camera.matrixWorld.elements[13] <= mirror.matrixWorld.elements[13] + 0.0001) return
    // Only Max supersamples. Bound both area and longest edge in narrow embeds.
    const { width, height } = renderer.domElement
    if (width !== bufferWidth || height !== bufferHeight) {
      bufferWidth = width
      bufferHeight = height
      const edge = Math.min(maxEdge, renderer.capabilities.maxTextureSize)
      const scale = Math.min(tier.scale, Math.sqrt(pixels / (width * height)), edge / Math.max(width, height))
      target.setSize(Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale)))
      mirror.forceUpdate = true
    }
    if (!mirror.forceUpdate && projection.equals(camera.projectionMatrix) && plane.equals(mirror.matrixWorld)) {
      if (world.equals(camera.matrixWorld) || mirror.frameTime - mirror.lastCapture < mirror.orbitInterval) return
    }
    const reflected = mirror.getReflectionCamera(camera)
    reflected.layers.set(REFLECTION_LAYER)
    for (let i = 0; i < shells.length; i++) shells[i].layers.disable(REFLECTION_LAYER)
    for (let i = 0; i < meshes.length; i++) {
      const mesh = meshes[i]
      originals[i] = mesh.material
      const reflection = mesh.material.userData?.reflectionMaterial
      if (reflection) mesh.material = reflection
    }
    // Facets use their analytic environment while drawing into the water texture.
    // Disable the sampler itself as well as the branch to avoid WebGL feedback.
    const facets = mirror.facetUniforms
    const waterMap = facets?.uFacetWaterMap.value
    const waterOn = facets?.uFacetWaterOn.value
    if (facets) {
      facets.uFacetWaterMap.value = null
      facets.uFacetWaterOn.value = 0
    }
    try {
      render.call(mirror, renderer, scene, camera)
      // Orbit and resize captures also satisfy the animated pose's refresh interval.
      mirror.lastCapture = mirror.frameTime
      world.copy(camera.matrixWorld)
      projection.copy(camera.projectionMatrix)
      plane.copy(mirror.matrixWorld)
      if (!low) {
        material.uniforms.uWorldFromClip.value.copy(reflected.projectionMatrix).invert()
          .premultiply(reflected.matrixWorld)
      }
    } finally {
      if (facets) {
        facets.uFacetWaterMap.value = waterMap
        facets.uFacetWaterOn.value = waterOn
      }
      for (let i = 0; i < meshes.length; i++) meshes[i].material = originals[i]
      for (let i = 0; i < shells.length; i++) shells[i].layers.enable(REFLECTION_LAYER)
    }
  }
  return mirror
}

// Blend two soft, height-aware contact patches into the key light's actual shadow.
// Both passes use the same posed foot joints.
function floorShadow(shader) {
  shader.uniforms.uFeet = this.userData.contacts
  shader.vertexShader = `varying vec2 vFloor; varying vec3 vWorld;\n${shader.vertexShader}`
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      vFloor = position.xy;
      vWorld = (modelMatrix * vec4(position, 1.0)).xyz;`)
  shader.fragmentShader = /* glsl */ `
    uniform vec3 uFeet[2];
    varying vec2 vFloor;
    varying vec3 vWorld;
    float footprint(vec3 foot) {
      vec3 d = vWorld - foot;
      // Height of the toe above this floor point: the patch widens and fades as it lifts.
      float h = max(0.0, -d.y - 0.026);
      float spread = 1.0 + h * 9.0;
      d.y = 0.0;
      d.xz *= vec2(16.0, 9.0) / spread;
      float r2 = dot(d, d);
      float lift = 1.0 - smoothstep(0.06, 0.34, h);
      float fall = lift / (spread * spread);
      return fall * (0.76 * exp(-r2) + 0.24 * exp(-0.25 * r2));
    }
    ${shader.fragmentShader}
  `.replace('#include <tonemapping_fragment>', `
    float contact = max(footprint(uFeet[0]), footprint(uFeet[1]));
    gl_FragColor.a += (opacity - gl_FragColor.a) * contact * 0.86;
    gl_FragColor.a *= 1.0 - smoothstep(1.1, 4.0, length(vFloor));
  `)
}

function sizeShadow(light, tier) {
  const { shadow } = light
  const size = tier.shadowSize
  const { map, mapPass } = shadow
  if ((map && (map.width !== size || map.height !== size)) ||
      (mapPass && (mapPass.width !== size || mapPass.height !== size))) {
    // Recreate the framebuffer and owned depth attachment together on the next shadow draw.
    shadow.dispose()
    shadow.map = null
    shadow.mapPass = null
  }
  shadow.mapSize.set(size, size)
  shadow.radius = tier.blur
}

function updateDrops(cache, u, pose, now, walking, y) {
  const drops = u.uDrops.value
  // The touchdown marker is a clip time; the feet may reach the floor a little later
  // (return flight), so each foot keeps its landing pending until it is really down.
  if (pose.touchdown < cache.touchdown) syncContacts(cache, u, pose)
  if (pose.touchdown > cache.touchdown) {
    cache.touchdown = pose.touchdown
    cache.pendingUntil = now + 1.2
    cache.pending[0] = cache.pending[1] = true
  }
  const waiting = now < cache.pendingUntil
  for (let i = 0; i < 2; i++) {
    const foot = pose.feet[i]
    const height = foot.y - y
    const down = height < 0.045
    // A walking strike needs a real swing: the foot must have lifted clearly
    // before it comes back down. Idle clip sway never clears the lift line.
    if (!walking) cache.lifted[i] = false
    else if (height > 0.09) cache.lifted[i] = true
    const landing = waiting && cache.pending[i] && down
    const strike = down && cache.lifted[i] && now - cache.stepAt[i] > 0.18
    if (landing || strike) {
      drops[cache.drop].set(foot.x, foot.z, now, landing ? 0.068 : 0.038)
      cache.drop = (cache.drop + 1) % drops.length
      cache.stepAt[i] = now
      cache.rippleUntil = now + RIPPLE_DURATION
      cache.pending[i] = false
    }
    if (down) cache.lifted[i] = false
  }
}

// Keeps the contact state in step while rings are not drawn (reduced motion, other
// floors, perched phases), so reactivating never replays old landings.
function syncContacts(cache, u, pose) {
  if (pose) cache.touchdown = pose.touchdown
  cache.pendingUntil = 0
  cache.rippleUntil = 0
  cache.pending[0] = cache.pending[1] = false
  cache.lifted[0] = cache.lifted[1] = false
  cache.stepAt[0] = cache.stepAt[1] = -1
  if (u) {
    for (let i = 0; i < u.uDrops.value.length; i++) u.uDrops.value[i].w = 0
  }
}

function StageFloor({ stageRef, y, reducedMotion, isMobile, degraded }) {
  const group = useRef(null)
  const grid = useRef(null)
  const shadow = useRef(null)
  const shadowData = useMemo(() => ({
    contacts: { value: [new THREE.Vector3(0, 10, 0), new THREE.Vector3(0, 10, 0)] }
  }), [])
  const gridUniforms = useMemo(() => ({
    uOpacity: { value: 0 }, uTime: { value: 0 }, uStyle: { value: 0 }
  }), [])
  const quality = stageRef.current.look.quality ?? 'medium'
  const low = quality === 'low' || (quality === 'medium' &&
    (isMobile || degraded || navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4))
  const tier = low ? FLOOR_QUALITY.low : FLOOR_QUALITY[quality]
  const normal = useMemo(rippleTexture, [])
  const cache = useMemo(() => ({
    drops: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, -10, 0)),
    rippleUntil: 0, waterVisible: false, waterStart: 0,
    lastShadow: -1, key: null, shadowKeys: [], tier: null, pose: null, moving: false, revealing: false,
    blinking: false, animation: null, showcase: false, degraded: null, phase: null,
    davidNodes: null, paperNodes: null, davidLighting: null, davidHeat: null, heatStep: 0, palette: null, lines: null,
    lights3d: 0, lightsDavid: 0, lighting: null, intensity: 0, surface: null, wireStyle: null, reducedMotion: null,
    lifted: [false, false], pending: [false, false], pendingUntil: 0, stepAt: [-1, -1], drop: 0, touchdown: 0
  }), [])
  const mobileMax = tier === FLOOR_QUALITY.max && isMobile
  const water = useMemo(() => {
    const mirror = makeWater(tier, shadowData.contacts, normal, mobileMax)
    mirror.material.uniforms.uDrops.value = cache.drops
    mirror.onAfterRender = () => { stageRef.current.waterRendered = true }
    return mirror
  }, [tier, shadowData, normal, cache, stageRef, mobileMax])

  useLayoutEffect(() => {
    const stage = stageRef.current
    stage.waterMirror = water
    return () => { stage.waterMirror = null }
  }, [stageRef, water])

  useEffect(() => () => normal.dispose(), [normal])
  useEffect(() => () => {
    water.geometry.dispose()
    water.dispose()
  }, [water])

  useFrame(({ clock, scene, controls, invalidate }) => {
    const {
      feet, gridOpacity, waterBlend, waterOpacity, look, keyLight, rimLight, floorPose, rigShowcase,
      blinkActive, phase, transition, getDavidNodes, getCanaryNodes, lights3d, lightsDavid, davidHeat, davidHeatFade
    } = stageRef.current
    stageRef.current.rippleUntil = 0
    const isWater = look.floor === 'water'
    const visible = (isWater ? waterOpacity : gridOpacity) > 0.005
    const grounded = gridOpacity > 0.005 && !!floorPose && (!isWater || waterBlend === 0)
    // Keep one shadow variant throughout the lighting crossfade, even when the
    // floor has faded out. Only draw the map while it has a visible receiver.
    const key = lights3d > 0 && look.floor !== 'off' ? keyLight : null
    const showShadow = !!key && visible && grounded
    const tierChanged = cache.tier !== tier
    if (tierChanged) {
      // Inactive moods can still own large targets from the previous preset.
      for (let i = 0; i < cache.shadowKeys.length; i++) sizeShadow(cache.shadowKeys[i], tier)
      cache.tier = tier
    }
    const resumeShadow = showShadow && (tierChanged || !shadow.current.visible || cache.key !== key)
    shadow.current.visible = showShadow
    if (cache.key !== key) {
      if (cache.key) cache.key.castShadow = false
      if (key) {
        if (!cache.shadowKeys.includes(key)) {
          cache.shadowKeys.push(key)
          sizeShadow(key, tier)
        }
        key.castShadow = true
        key.shadow.autoUpdate = false
      }
      cache.key = key
    }
    if (key && !showShadow) key.shadow.needsUpdate = false
    group.current.visible = visible
    if (!visible) {
      water.visible = cache.waterVisible = false
      syncContacts(cache, null, floorPose)
      return
    }

    const center = isWater ? stageRef.current.node3dBlend * (1 - waterBlend) : 1
    group.current.position.set(feet ? feet.x * center : 0, y, feet ? feet.y * center : 0)
    const now = clock.elapsedTime
    const rigChanged = cache.pose !== floorPose
    const moving = !!transition || (rigShowcase && floorPose?.moving)
    const changed = moving !== cache.moving || rigChanged || cache.lighting !== look.lighting
      || cache.surface !== look.surface || cache.reducedMotion !== reducedMotion
    cache.moving = moving
    cache.pose = floorPose
    const contacts = shadowData.contacts.value
    if (grounded) {
      contacts[0].copy(floorPose.feet[0])
      contacts[1].copy(floorPose.feet[1])
    } else {
      // Without depth on the low tier, estimate blur from the base, never the perched toes.
      contacts[0].copy(group.current.position)
      contacts[1].copy(DAVID_ORIGIN)
    }
    // Stagger the key and the mirror on low-end devices instead of redrawing the
    // rig three times in one frame. Always capture the last pose when motion stops.
    const dynamicLight = lights3d > 0 && !reducedMotion && (look.lighting === 'aurora' || look.lighting === 'storm')
    const fading = cache.lights3d !== lights3d || cache.lightsDavid !== lightsDavid
      || cache.intensity !== look.lightIntensity
    cache.lights3d = lights3d
    cache.lightsDavid = lightsDavid
    cache.lighting = look.lighting
    cache.intensity = look.lightIntensity
    cache.surface = look.surface
    cache.reducedMotion = reducedMotion
    const david = phase === 'david'
    const revealing = rigShowcase && floorPose?.revealing
    const active = !!transition || revealing || (moving && look.animation !== 'idle')
    const interval = david ? tier.david : active ? tier.active : tier.idle
    const blinking = phase !== '2d' && !!blinkActive
    const animatedMirror = moving || revealing || dynamicLight || (david && !reducedMotion && floorPose)
    const capture = isWater && (blinking || cache.blinking || (animatedMirror && now - water.lastCapture >= interval))
    shadow.current.opacity = gridOpacity * (look.floor === 'water' ? 0.58 : 0.8)
    if (showShadow) {
      const animated = moving || (look.lighting === 'aurora' && !reducedMotion)
      const shadowDue = low ? (!capture && now - cache.lastShadow >= 0.064) || now - cache.lastShadow > 0.1
        : active || now - cache.lastShadow >= tier.idle
      const dirty = resumeShadow || changed || (animated && shadowDue)
      if (dirty) cache.lastShadow = now
      key.shadow.needsUpdate = dirty
    }

    grid.current.visible = FLOOR_STYLES[look.floor] !== undefined
    if (grid.current.visible) {
      const { uniforms } = grid.current.material
      uniforms.uOpacity.value = gridOpacity
      uniforms.uStyle.value = FLOOR_STYLES[look.floor]
      uniforms.uTime.value = reducedMotion ? 0.95 / 0.16 : clock.elapsedTime
    }

    const wasWater = water.visible
    water.visible = isWater
    if (!water.visible) {
      cache.waterVisible = false
      syncContacts(cache, null, floorPose)
      return
    }
    const rebind = !wasWater || rigChanged || cache.davidNodes !== getDavidNodes || cache.paperNodes !== getCanaryNodes
    if (rebind) water.bindRig(scene)
    cache.davidNodes = getDavidNodes
    cache.paperNodes = getCanaryNodes
    // Replacing the mirror on a tier change must not cancel a landing in progress.
    if (!cache.waterVisible) {
      syncContacts(cache, water.material.uniforms, floorPose)
      cache.waterStart = now
    }
    cache.waterVisible = true
    water.frameTime = now
    // Reflector clears this flag only when drawn. Keep the last open eye and settled
    // pose pending even if the floor was culled when the animation ended.
    const orbitInterval = david && controls?.autoRotate ? tier.orbit : 0
    // The low-tier marble omits heat. Quantize the full shader's asymptotic fade so it can settle.
    const heatStep = Math.round((davidHeatFade ?? 0) * 32)
    const heatChanged = !low && david && (cache.davidHeat !== davidHeat || cache.heatStep !== heatStep)
    water.forceUpdate ||= changed || capture || fading || rebind || heatChanged || cache.degraded !== degraded
      || cache.revealing !== revealing || cache.animation !== look.animation || cache.showcase !== rigShowcase
      || cache.phase !== phase || water.orbitInterval !== orbitInterval || cache.davidLighting !== look.davidLighting
      || cache.palette !== look.palette2d || cache.lines !== look.lines2d || cache.wireStyle !== look.wireStyle
    water.orbitInterval = orbitInterval
    cache.wireStyle = look.wireStyle
    cache.phase = phase
    cache.davidLighting = look.davidLighting
    cache.davidHeat = davidHeat
    cache.heatStep = heatStep
    cache.palette = look.palette2d
    cache.lines = look.lines2d
    cache.blinking = blinking
    cache.revealing = revealing
    cache.animation = look.animation
    cache.showcase = rigShowcase
    cache.degraded = degraded
    const u = water.material.uniforms
    const fade = reducedMotion ? 1 : THREE.MathUtils.smoothstep(now - cache.waterStart, 0, 0.4)
    if (phase === '2d' && fade < 1) invalidate()
    u.uOpacity.value = waterOpacity * fade
    u.uTime.value = reducedMotion ? 0 : now
    if (!reducedMotion && grounded && (phase === '3d' || phase === '3d->david')) {
      updateDrops(cache, u, floorPose, now, rigShowcase && look.animation === 'walk', y)
    } else syncContacts(cache, u, floorPose)
    stageRef.current.rippleUntil = fade < 1 ? cache.waterStart + 0.4 : cache.rippleUntil
    if (rimLight && (lights3d || lightsDavid)) {
      u.uRimColor.value.copy(rimLight.color).multiplyScalar(rimLight.intensity / (1.5 + rimLight.intensity))
    } else {
      u.uRimColor.value.setRGB(0, 0, 0)
    }
  })

  return (
    <>
      <group ref={group} position={[0, y, 0]} visible={false} rotation={[-Math.PI / 2, 0, 0]}>
        <primitive object={water} renderOrder={-2} />
        <mesh ref={grid} renderOrder={-2}>
          <planeGeometry args={[28, 28]} />
          <shaderMaterial
            uniforms={gridUniforms} vertexShader={FLOOR_VERTEX} fragmentShader={FLOOR_FRAGMENT}
            transparent depthWrite={false} toneMapped={false}
          />
        </mesh>
        <mesh receiveShadow renderOrder={-1}>
          <planeGeometry args={[8, 8]} />
          <shadowMaterial ref={shadow} depthWrite={false} userData={shadowData} onBeforeCompile={floorShadow} />
        </mesh>
      </group>
    </>
  )
}

// Drift stays on the back half of the rig so coloured rims never become the frontal key.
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
    { type: 'spot', color: '#fff3dc', position: [1.2, 2.6, 2.1], intensity: 8.6, angle: 0.85, penumbra: 0.84 },
    { type: 'point', color: '#01ffff', position: [-2.1, 0.85, 0.55], intensity: 10.5, drift: 0.29, phase: 0 },
    { type: 'point', color: '#ff168e', position: [0.38, 1.1, -2.15], intensity: 13, drift: 0.23, phase: 2.4 },
    { type: 'hemisphere', color: '#efeaff', ground: '#744b9b', intensity: 0.92, breathe: true }
  ],
  spotlight: [
    { type: 'spot', color: '#ffffff', position: [0.4, 4.5, 0.8], intensity: 60, angle: 0.42, penumbra: 0.55 },
    { type: 'directional', color: '#01ffff', position: [-2.5, 0.8, -3], intensity: 0.6 },
    { type: 'ambient', color: '#ffffff', intensity: 0.04 }
  ]
}

function MoodLight({ spec, mood, stageRef, reducedMotion, index }) {
  const ref = useRef(null)
  const { type, color, ground, position, angle, penumbra } = spec

  useFrame((state) => {
    const light = ref.current
    const { lights3d, look } = stageRef.current
    const m = look.lighting === mood ? lights3d * look.lightIntensity : 0
    if (!m) {
      if (light.visible) setLight(light, 0)
      return
    }
    if (index === 0) stageRef.current.keyLight = light
    if (index === 1) stageRef.current.rimLight = light
    const t = reducedMotion ? 1 : state.clock.elapsedTime
    let gain = spec.intensity * m
    if (spec.drift) {
      const a = spec.phase + t * spec.drift
      const sway = Math.sin(a)
      light.position.set(position[0] + sway * 0.32, position[1] + Math.cos(a) * 0.46, position[2] + sway * 0.24)
      gain *= 1 + 0.16 * sway
    }
    if (spec.breathe) gain *= 1 + 0.09 * Math.sin(t * 0.42)
    setLight(light, gain)
  })

  if (type === 'ambient') return <ambientLight ref={ref} color={color} intensity={0} />
  if (type === 'hemisphere') return <hemisphereLight ref={ref} args={[color, ground, 0]} />
  if (type === 'point') return <pointLight ref={ref} color={color} distance={8} decay={1.4} intensity={0} />
  if (type === 'spot') {
    return (
      <spotLight
        ref={ref} color={color} position={position} angle={angle} penumbra={penumbra}
        decay={1.2} intensity={0}
        shadow-intensity={0.75}
      />
    )
  }
  return <directionalLight ref={ref} color={color} position={position} intensity={0} {...(index === 0 && KEY_SHADOW)} />
}

function MoodLights({ stageRef, reducedMotion }) {
  return Object.entries(MOODS).flatMap(([mood, specs]) => specs.map((spec, index) => (
    <MoodLight key={`${mood}-${index}`} spec={spec} mood={mood} index={index} stageRef={stageRef} reducedMotion={reducedMotion} />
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
    setLight(keyRef.current, 3.2 * m)
    if (m > 0) {
      stageRef.current.keyLight = keyRef.current
      stageRef.current.rimLight = rimRef.current
    }
    setLight(rimRef.current, 0.9 * m)
    setLight(fillRef.current, 0.08 * m)
  })

  return (
    <>
      <directionalLight ref={keyRef} position={[1.2, 5, 1.6]} intensity={0} color="#ffffff" {...KEY_SHADOW} />
      <directionalLight ref={rimRef} position={[-3, 1.2, -3.5]} intensity={0} color="#e6007a" />
      <ambientLight ref={fillRef} intensity={0} />
    </>
  )
}

export { DAVID_LIGHT_GAINS, KEY_SHADOW, MOODS, MoodLights, NoirLights, REFLECTION_LAYER, setLight, StageFloor }
