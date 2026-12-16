// @ts-nocheck
import {
  Box3, BufferGeometry, DoubleSide, MeshLambertMaterial, MeshPhysicalMaterial,
  ShaderChunk, SkinnedMesh, Vector3
} from 'three'
import { scanPars } from './canaryScan'
import { prepareFeatherGeometry } from './featherGeometry'

const featherSilhouette = /* glsl */ `
  float plumageSilhouette(vec4 vane, float flight, vec3 tip) {
    if (flight < 0.5) return 1.0;
    float along = vane.z / max(tip.x, 0.001);
    float gap = tip.y * smoothstep(0.5, 0.9, along);
    float roundedTip = sqrt(clamp((1.0 - along) / max(tip.z, 0.001), 0.0, 1.0));
    float edge = (1.0 - gap) * roundedTip - vane.w;
    float aa = max(fwidth(edge), 0.002);
    float coverage = smoothstep(-aa, aa, edge);
    return coverage * (1.0 - smoothstep(1.0 - fwidth(along), 1.0, along));
  }

  float plumageCovertCoverage(vec4 vane, float covert) {
    if (covert <= 0.0) return 1.0;
    float strand = fract(vane.x * 110.0 + 0.5) * 2.0 - 1.0;
    float tip = 0.82 + 0.17 * sqrt(max(0.0, 1.0 - strand * strand));
    float aa = max(fwidth(vane.z), 0.018);
    return 1.0 - covert * smoothstep(tip - aa, tip + aa, vane.z);
  }

  float plumageTailTip(float across, float center) {
    float lateral = (across - center) / 0.60;
    return 0.18 + 0.035 * (0.5 + 0.5 * sin(center * 2.4))
      + 0.12 * sqrt(max(0.0, 1.0 - lateral * lateral));
  }

  float plumageTailEdge(float across) {
    float lane = across * 36.0;
    float center = floor(lane + 0.5);
    return max(plumageTailTip(lane, center),
      max(plumageTailTip(lane, center - 1.0), plumageTailTip(lane, center + 1.0)));
  }
`

const featherPars = /* glsl */ `
  uniform float uSurfaceFill;
  uniform vec3 uPlumageExtent;
  varying vec3 vPlumagePosition;
  varying vec3 vPlumageNormal;
  varying float vPlumageFlight;
  varying vec4 vPlumageVane;
  varying float vPlumageFoot;
  varying vec2 vPlumageFootDetail;
  varying vec3 vPlumageTip;
  varying vec3 vPlumageContour;
  varying vec3 vPlumageTail;
  ${featherSilhouette}

  float plumageHash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  vec2 plumageDown(vec2 p) {
    vec2 uv = p * vec2(165.0, 210.0);
    uv += vec2(sin(p.y * 73.0), sin(p.x * 61.0)) * 0.45;
    float row = floor(uv.y);
    uv.x += plumageHash(vec2(row, 3.0)) * 4.0;
    vec2 id = floor(uv);
    vec2 cell = fract(uv) - 0.5;
    float seed = plumageHash(id);
    float arc = cell.y + cell.x * cell.x * (0.5 + seed * 0.7) + (seed - 0.5) * 0.75;
    float aa = max(fwidth(arc), 0.08);
    float layer = exp(-pow2((arc - 0.3) / (0.16 + aa))) * (0.35 + seed * 0.65);
    float resolved = 1.0 - smoothstep(0.35, 1.2, max(fwidth(uv.x), fwidth(uv.y)));
    float grainPhase = (p.y + p.x * 0.27) * 1300.0;
    float grain = sin(grainPhase) * (1.0 - smoothstep(0.5, 2.0, fwidth(grainPhase)));
    return vec2((0.5 - layer) * 0.000058 + grain * 0.000012,
      layer * (0.11 + seed * 0.075) + seed * 0.03) * resolved;
  }

  vec2 plumageCoverts(vec2 p) {
    vec2 uv = p * vec2(34.0, 40.0);
    float row = floor(uv.y);
    uv.x += row * 0.5 + plumageHash(vec2(row, 7.0)) * 0.65;
    vec2 id = floor(uv);
    vec2 cell = fract(uv) - 0.5;
    float seed = plumageHash(id);
    float arc = cell.y + cell.x * cell.x * (0.9 + seed * 0.35);
    float aa = max(fwidth(arc), 0.04);
    float edge = exp(-pow2((arc - 0.28) / (0.10 + aa)));
    float raised = exp(-pow2((arc - 0.06) / (0.24 + aa)));
    float resolved = 1.0 - smoothstep(0.6, 1.4, max(fwidth(uv.x), fwidth(uv.y)));
    return vec2(raised * 0.0011 - edge * 0.00030,
      edge * (0.19 + seed * 0.07) + seed * 0.025) * resolved;
  }

  uniform sampler2D uDownTexture;

  float fiberGrain(vec2 uv) {
    return clamp((texture2D(uDownTexture, uv).r - 0.515) * 15.0, -2.8, 2.8);
  }

  vec3 plumageFeathers() {
    vec3 p = vPlumagePosition;
    vec3 weights = pow(abs(normalize(vPlumageNormal)), vec3(4.0));
    weights /= weights.x + weights.y + weights.z;
    float contourScale = mix(1.0, 1.8, smoothstep(0.76, 0.92, p.z));
    vec2 down = plumageDown(p.zy * contourScale) * weights.x
      + plumageDown(p.xz * contourScale) * weights.y
      + plumageDown(p.xy * contourScale) * weights.z;
    // The teaser's feather photograph adds relief and pigment in bind space, not screen space.
    vec2 flow = vec2(p.y * 0.89 - p.z * 0.46, -p.z * 0.89 - p.y * 0.46);
    vec2 detail = vec2(5.6, 5.0);
    float fibers = fiberGrain(flow * detail + vec2(0.35, 0.17)) * weights.x
      + fiberGrain(vec2(p.x, -p.z) * detail + vec2(0.54, 0.29)) * weights.y
      + fiberGrain(vec2(p.x, -p.y) * detail + vec2(0.56, 0.68)) * weights.z;
    down += fibers * vec2(0.00012, -0.32);
    if (vPlumageContour.x > 0.0) {
      down += plumageCoverts(vPlumageVane.xy) * vPlumageContour.x;
    }
    float across = abs(vPlumageVane.x);
    float shaftAA = max(fwidth(vPlumageVane.x), 0.00015);
    float shaft = 1.0 - smoothstep(0.00045, 0.0013 + shaftAA, across);
    float phase = vPlumageVane.y * 850.0 - across * 380.0;
    float resolved = 1.0 - smoothstep(0.7, 4.0, fwidth(phase));
    float barb = sin(phase) * resolved;
    float vaneHeight = shaft * 0.00028;
    #ifndef PLUMAGE_LOW
      vaneHeight += barb * 0.000055;
    #endif
    return vec3(mix(down.x, vaneHeight, vPlumageFlight),
      mix(down.y * mix(0.26, 1.0, vPlumageContour.x), (0.5 - 0.5 * barb) * 0.075, vPlumageFlight),
      shaft * vPlumageFlight);
  }

  vec3 plumageBump(vec3 surfaceNormal, float height) {
    vec3 dx = dFdx(-vViewPosition);
    vec3 dy = dFdy(-vViewPosition);
    vec3 restDx = dFdx(vPlumagePosition);
    vec3 restDy = dFdy(vPlumagePosition);
    float scale = sqrt((dot(dx, dx) + dot(dy, dy))
      / max(dot(restDx, restDx) + dot(restDy, restDy), 1e-12));
    vec3 rx = cross(dy, surfaceNormal);
    vec3 ry = cross(surfaceNormal, dx);
    float determinant = dot(dx, rx) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 gradient = (dFdx(height) * rx + dFdy(height) * ry) * scale;
    return normalize(surfaceNormal - sign(determinant) * gradient / max(abs(determinant), 1e-10));
  }
`

const restVertex = (shader, uniforms) => {
  Object.assign(shader.uniforms, uniforms)
  shader.vertexShader = `
    uniform vec3 uPlumageMin;
    uniform float uPlumageDepth;
    uniform float uGlitch;
    uniform float uGlitchTime;
    attribute float scanArrival;
    attribute float plumageFlight;
    attribute vec4 plumageVane;
    attribute float plumageFoot;
    attribute vec2 plumageFootDetail;
    attribute vec3 plumageTip;
    attribute vec3 plumageContour;
    attribute vec3 plumageTail;
    varying float vScanArrival;
    varying vec3 vPlumagePosition;
    varying vec3 vPlumageNormal;
    varying float vPlumageFlight;
    varying vec4 vPlumageVane;
    varying float vPlumageFoot;
    varying vec2 vPlumageFootDetail;
    varying vec3 vPlumageTip;
    varying vec3 vPlumageContour;
    varying vec3 vPlumageTail;
    ${shader.vertexShader}
  `.replace('#include <begin_vertex>', `
    #include <begin_vertex>
    if (uGlitch > 0.001) {
      float gNormY = (position.y - uPlumageMin.y) / max(uPlumageDepth, 0.001);
      float gTick = floor(uGlitchTime * 28.0);
      float gBand = floor(gNormY * 11.0 + gTick * 0.43);
      float gRand = fract(sin(gBand * 127.1 + gTick * 311.7) * 43758.5453);
      float gShift = (gRand - 0.5) * 2.0 * step(1.0 - uGlitch * 0.75, gRand) * uGlitch * uPlumageDepth * 0.07;
      transformed.x += gShift;
    }
  `).replace('#include <skinning_vertex>', `
    vPlumagePosition = (position - uPlumageMin) / uPlumageDepth;
    vPlumageNormal = normal;
    vPlumageFlight = plumageFlight;
    vPlumageVane = plumageVane;
    vPlumageFoot = plumageFoot;
    vPlumageFootDetail = plumageFootDetail;
    vPlumageTip = plumageTip;
    vPlumageContour = plumageContour;
    vPlumageTail = plumageTail;
    #include <skinning_vertex>
    vScanArrival = scanArrival;
  `)
}

const makeContourShells = (resources, mesh, uniforms) => {
  const geometry = new BufferGeometry()
  geometry.attributes = mesh.geometry.attributes
  const { position, plumageFlight, plumageFoot } = geometry.attributes
  const source = mesh.geometry.index
  const indices = []
  const count = source ? source.count : position.count
  for (let i = 0; i < count; i += 3) {
    const a = source ? source.getX(i) : i
    const b = source ? source.getX(i + 1) : i + 1
    const c = source ? source.getX(i + 2) : i + 2
    if (Math.max(plumageFlight.getX(a), plumageFlight.getX(b), plumageFlight.getX(c)) > 0.1
      || Math.max(plumageFoot.getX(a), plumageFoot.getX(b), plumageFoot.getX(c)) > 0.2) continue
    indices.push(a, b, c)
  }
  geometry.setIndex(indices)
  resources.push(geometry)
  for (let layer = 1; layer <= 2; layer += 1) {
    const material = new MeshLambertMaterial({
      color: '#ffffff', side: DoubleSide, depthWrite: false, transparent: true,
      alphaTest: 0.001, fog: false
    })
    material.customProgramCacheKey = () => `ksm-canary-contour-shell-${layer}`
    material.onBeforeCompile = (shader) => {
      restVertex(shader, uniforms)
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        transformed += normal * uPlumageDepth * ${((layer / 2) * 0.005).toFixed(6)};
      `)
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `
          #include <common>
          ${scanPars}
          uniform vec3 uPlumageExtent;
          varying vec3 vPlumagePosition;
          varying vec3 vPlumageNormal;
          varying vec3 vPlumageContour;
          varying vec4 vPlumageVane;
          ${featherSilhouette}
          float shellHash(vec3 p) {
            return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
          }
        `)
        .replace('#include <color_fragment>', `
          #include <color_fragment>
          if (uScan <= 0.0 || plumageFillDistance() < 0.0 || uGlitch > 0.35) discard;
          vec3 p = vPlumagePosition;
          float side = abs(p.x - uPlumageExtent.x * 0.5);
          float eyeDistance = length((vec3(side, p.y, p.z) - vec3(0.054, 0.559, 0.887))
            * vec3(48.0, 83.0, 83.0));
          if (p.z > 0.925 || eyeDistance < 1.15) discard;
          if (vPlumageContour.y * smoothstep(0.16, 0.24, vPlumageContour.z) > 0.1) discard;
          float grazing = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
          float rim = smoothstep(0.75, 0.98, grazing);
          vec3 cell = floor(p * vec3(310.0, 440.0, 340.0));
          float strand = shellHash(cell);
          float coverage = rim * plumageCovertCoverage(vPlumageVane, vPlumageContour.x)
            * smoothstep(${(layer * 0.18).toFixed(2)}, 0.95, strand)
            * ${(0.62 - layer * 0.14).toFixed(2)};
          diffuseColor.a *= coverage;
          float dorsal = smoothstep(0.26, 0.52, p.y);
          diffuseColor.rgb *= mix(vec3(0.82, 0.40, 0.002), vec3(1.0, 0.69, 0.006), dorsal);
        `)
    }
    const shell = new SkinnedMesh(geometry, material)
    shell.name = `contour-plumage-${layer}`
    shell.skeleton = mesh.skeleton
    shell.bindMatrix.copy(mesh.bindMatrix)
    shell.bindMatrixInverse.copy(mesh.bindMatrixInverse)
    shell.bindMode = mesh.bindMode
    shell.frustumCulled = false
    shell.renderOrder = mesh.renderOrder + 1
    mesh.add(shell)
    resources.push(material)
  }
}

export const createPlumage = (resources, meshes, {
  quality = 'high',
  downTexture,
  surfaceFill = { value: 0.7 },
  uScan,
  uGlitch,
  uGlitchTime
} = {}) => {
  const bounds = new Box3()
  for (const mesh of meshes) {
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox()
    bounds.union(mesh.geometry.userData.plumageBounds || mesh.geometry.boundingBox)
  }
  const size = bounds.getSize(new Vector3())
  const uniforms = { uScan, uGlitch, uGlitchTime, uSurfaceFill: surfaceFill }
  const shaderUniforms = {
    ...uniforms,
    uDownTexture: { value: downTexture },
    uPlumageMin: { value: bounds.min },
    uPlumageDepth: { value: size.z },
    uPlumageExtent: { value: size.clone().multiplyScalar(1 / size.z) }
  }
  const material = new MeshPhysicalMaterial({
    color: '#ffffff', roughness: 0.84, metalness: 0,
    sheen: 0.55, sheenColor: '#fff5af', sheenRoughness: 0.88,
    anisotropy: 0.5, anisotropyRotation: Math.PI / 2,
    clearcoat: 0.45, clearcoatRoughness: 0.08,
    side: DoubleSide, fog: false,
    transparent: true, alphaTest: 0.001
  })
  material.defines = { ...material.defines, ...(quality === 'low' ? { PLUMAGE_LOW: 1 } : {}) }
  material.customProgramCacheKey = () => `ksm-canary-feathers-v1-${quality === 'low' ? 'low' : 'high'}`
  material.onBeforeCompile = (shader) => {
    restVertex(shader, shaderUniforms)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${scanPars}\n${featherPars}`)
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        float coverage = plumageSilhouette(vPlumageVane, vPlumageFlight, vPlumageTip);
        float tailEdge = plumageTailEdge(vPlumageTail.x);
        float tailAA = max(fwidth(vPlumageTail.y), 0.006);
        float tailCovert = 1.0 - smoothstep(tailEdge - tailAA, tailEdge + tailAA, vPlumageTail.y);
        coverage *= 1.0 - vPlumageContour.y * (1.0 - tailCovert);
        coverage *= plumageCovertCoverage(vPlumageVane, vPlumageContour.x);
        diffuseColor.a *= coverage;
        vec3 plumage = plumageFeathers();
        vec3 p = vPlumagePosition;
        float side = abs(p.x - uPlumageExtent.x * 0.5);
        float eyeDistance = length((vec3(side, p.y, p.z) - vec3(0.054, 0.559, 0.887))
          * vec3(48.0, 83.0, 83.0));
        float eyeAA = max(fwidth(eyeDistance), 0.04);
        float eye = 1.0 - smoothstep(0.75 - eyeAA, 0.9 + eyeAA, eyeDistance);
        float beak = smoothstep(0.926, 0.946, p.z);
        float foot = smoothstep(0.35, 0.85, vPlumageFoot);
        float bare = max(eye, max(beak, foot));
        float covertAcross = abs(fract(vPlumageVane.x * 140.0 + 0.5) - 0.5) * 2.0;
        float covertEdge = 0.12 + 0.045 * (1.0 - pow2(covertAcross));
        float covertAA = max(fwidth(vPlumageVane.z), 0.045);
        float flight = vPlumageFlight
          * smoothstep(covertEdge - covertAA, covertEdge + covertAA, vPlumageVane.z);
        flight = mix(flight, vPlumageFlight * (1.0 - tailCovert), vPlumageTail.z);
        vec2 covertUV = vec2(vPlumageVane.x * 190.0, vPlumageVane.z * 18.0);
        covertUV.x += floor(covertUV.y) * 0.5;
        vec2 covertCell = fract(covertUV) - 0.5;
        float covertArc = covertCell.y + pow2(covertCell.x) * 0.7;
        float covertLayer = exp(-pow2((covertArc - 0.35) / (0.17 + fwidth(covertArc))))
          * vPlumageFlight * (1.0 - flight);
        plumage.x += covertLayer * 0.000035;
        plumage.y += covertLayer * 0.025;
        float dorsal = smoothstep(0.26, 0.52, p.y);
        vec3 lemon = mix(vec3(0.82, 0.40, 0.002), vec3(1.0, 0.69, 0.006), dorsal);
        vec3 cream = mix(vec3(0.72, 0.69, 0.59), vec3(0.80, 0.79, 0.72),
          smoothstep(0.08, 0.65, max(vPlumageVane.z, vPlumageContour.z)));
        float innerWash = (1.0 - smoothstep(0.15, 0.65, vPlumageVane.z))
          * smoothstep(-0.002, 0.008, vPlumageVane.x);
        cream = mix(cream, vec3(0.88, 0.72, 0.32), innerWash * 0.12);
        float tailShadow = exp(-pow2((vPlumageTail.y - tailEdge - 0.012) / 0.025))
          * vPlumageTail.z * flight;
        cream *= 1.0 - tailShadow * 0.20;
        diffuseColor.rgb *= mix(lemon, cream, flight);
        diffuseColor.rgb *= 1.0 - plumage.y;
        diffuseColor.rgb *= 1.0 - plumage.z * flight * 0.26;
        float vaneEdge = smoothstep(0.45, 1.0, vPlumageVane.w);
        diffuseColor.rgb *= 1.0 - vaneEdge * flight * 0.10;
        float segmentPhase = vPlumageFootDetail.x * 1750.0;
        float segment = pow(0.5 + 0.5 * cos(segmentPhase), 5.0)
          * (1.0 - smoothstep(0.8, 3.0, fwidth(segmentPhase)));
        float claw = smoothstep(0.78, 0.94, vPlumageFootDetail.y) * foot;
        vec3 footColor = vec3(0.64, 0.28, 0.21) * (1.0 - segment * 0.23);
        diffuseColor.rgb = mix(diffuseColor.rgb, footColor, foot);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.25, 0.19, 0.13), claw);
        vec3 horn = mix(vec3(0.82, 0.74, 0.65), vec3(0.53, 0.52, 0.46),
          smoothstep(0.947, 0.985, p.z));
        diffuseColor.rgb = mix(diffuseColor.rgb, horn, beak);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.0025, 0.002, 0.0015), eye);
      `)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        roughnessFactor = mix(0.87, 0.56, flight);
        roughnessFactor = mix(roughnessFactor, 0.56, foot);
        roughnessFactor = mix(roughnessFactor, 0.42, max(beak, claw));
        roughnessFactor = mix(roughnessFactor, 0.12, eye);
      `)
      .replace('#include <normal_fragment_begin>', `
        ${ShaderChunk.normal_fragment_begin.replace('vUv', 'vPlumageVane.xy')}
        if (vPlumageFlight < 0.5) {
          vec3 axis = abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 tangent = normalize(cross(axis, normal));
          tbn = mat3(tangent, cross(normal, tangent), normal);
        }
      `)
      .replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        normal = plumageBump(normal, plumage.x * (1.0 - bare)
          - segment * foot * (1.0 - claw) * 0.000035);
      `)
      .replace('#include <lights_physical_fragment>', `
        #include <lights_physical_fragment>
        material.clearcoat *= eye;
        material.sheenColor *= (1.0 - bare) * mix(1.0, 0.18, flight);
        material.specularColor *= mix(0.35, 1.0, max(flight, bare));
        material.specularColorBlended = material.specularColor;
        material.anisotropy *= flight;
        material.alphaT = mix(pow2(material.roughness), 1.0, pow2(material.anisotropy));
      `)
      .replace('#include <opaque_fragment>', `
        vec3 featherGlow = vec3(0.0);
        #if NUM_DIR_LIGHTS > 0
          for (int lightIndex = 0; lightIndex < NUM_DIR_LIGHTS; lightIndex++) {
            float backlight = max(0.0, dot(-normal, directionalLights[lightIndex].direction));
            float thin = mix(0.025, 0.20 + vaneEdge * 0.12, flight) * (1.0 - bare);
            featherGlow += directionalLights[lightIndex].color * diffuseColor.rgb * backlight * thin;
          }
        #endif
        float downOcclusion = mix(0.87, 1.0, smoothstep(-0.6, 0.55, vPlumageNormal.y));
        outgoingLight *= mix(downOcclusion, 1.0, max(flight, bare));
        outgoingLight += featherGlow;
        outgoingLight += diffuseColor.rgb * 0.16 * uSurfaceFill * (1.0 - bare);
        float grazing = 1.0 - saturate(abs(dot(normal, normalize(vViewPosition))));
        float featherTip = smoothstep(0.92, 1.0, vPlumageVane.z);
        diffuseColor.a *= 1.0 - flight * (pow(grazing, 5.0) * 0.18
          + featherTip * 0.18 + vaneEdge * 0.12);
        float scanDistance = plumageFillDistance();
        float scanPixel = max(fwidth(scanDistance), 0.0005);
        float revealed = smoothstep(-scanPixel, scanPixel, scanDistance);
        if (uScan <= 0.0) revealed = 0.0;
        if (uScan >= 1.0) revealed = 1.0;
        if (uScan >= 0.48 && revealed < 0.02) discard;
        outgoingLight = mix(vec3(1.0), outgoingLight, revealed);
        float scanActive = plumageFillActive();
        float scanBand = exp(-pow2(scanDistance / 0.10)) * scanActive;
        outgoingLight *= 1.0 - scanBand * 0.82;
        // During brand-book wireframe glitches, punch out bands (or full body at peak) so the cyan/magenta wireframe shows cleanly.
        if (uGlitch > 0.01) {
          float gMask = glitchBandMask(vPlumagePosition.y);
          float fullWire = smoothstep(0.72, 0.95, uGlitch);
          float cut = max(uGlitch * max(0.25, gMask), fullWire);
          if (cut > 0.55) discard;
          vec3 glitchTint = mix(vec3(0.004, 1.0, 1.0), vec3(0.902, 0.0, 0.478),
            step(0.5, glitchHash(floor(vPlumagePosition.y * 17.0) + floor(uGlitchTime * 24.0))));
          outgoingLight = mix(outgoingLight, glitchTint, cut * 0.75);
        }
        #include <opaque_fragment>
      `)
  }

  resources.push(material)

  for (const mesh of meshes) {
    if (!mesh.isSkinnedMesh) continue
    mesh.geometry = prepareFeatherGeometry(mesh, size.z)
    if (quality !== 'low') makeContourShells(resources, mesh, shaderUniforms)
  }

  return { material, uniforms }
}
