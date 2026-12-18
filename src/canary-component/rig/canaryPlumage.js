// @ts-nocheck
import { Box3, DoubleSide, MeshLambertMaterial, MeshStandardMaterial, Vector3 } from 'three'
import { scanPars } from './canaryScan'
import { prepareFeatherGeometry } from './featherGeometry'
import { makeContourShells } from './plumageContour'
import { downPars } from './plumageDown'
import { facePars } from './plumageFace'
import { footPars } from './plumageFeet'
import { lightPars } from './plumageLight'
import { vanePars } from './plumageVanes'

const featherPars = /* glsl */ `
  uniform float uSurfaceFill;
  uniform float uBlink;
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
  uniform sampler2D uDownTexture;
  uniform float uPlumageDetail;
  uniform float uMaxDpr;
  ${downPars}
  ${vanePars}
  ${facePars}
  ${footPars}
  ${lightPars}

  #ifndef PLUMAGE_LOW
  vec3 plumageBump(vec3 surfaceNormal, float height, out vec3 shaftDir) {
    vec3 dx = dFdx(-vViewPosition);
    vec3 dy = dFdy(-vViewPosition);
    // A line of constant transverse coordinate follows the shaft after skinning.
    vec3 shaft = dx * dFdy(vPlumageVane.x) - dy * dFdx(vPlumageVane.x);
    shaftDir = shaft * inversesqrt(max(dot(shaft, shaft), 1e-24));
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
  #endif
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

export const createPlumage = (resources, meshes, {
  quality = 'high',
  uMaxDpr = { value: 0 },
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
  const uniforms = {
    uScan, uGlitch, uGlitchTime, uMaxDpr, uBlink: { value: 0 },
    uSurfaceFill: surfaceFill, uPlumageDetail: { value: 1 }
  }
  const shaderUniforms = {
    ...uniforms,
    uDownTexture: { value: downTexture },
    uPlumageMin: { value: bounds.min },
    uPlumageDepth: { value: size.z },
    uPlumageExtent: { value: size.clone().multiplyScalar(1 / size.z) }
  }
  const compile = (shader) => {
    restVertex(shader, shaderUniforms)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <lights_pars_begin>', `
        #include <lights_pars_begin>
        ${scanPars}
        ${featherPars}
      `)
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        float plumageHeight, flight, vaneEdge, coverage;
        float eye, beak, glint, foot;
        shadeDown(diffuseColor.rgb, plumageHeight);
        shadeVanes(diffuseColor.rgb, plumageHeight, flight, vaneEdge, coverage);
        #ifdef PLUMAGE_LOW
          float plumageRoughness = 1.0;
        #else
          float plumageRoughness = mix(roughness, 0.54 + 0.12 * vaneEdge, flight);
          if (uMaxDpr > 0.0) {
            float crest = smoothstep(-0.00012, 0.00036, plumageHeight);
            plumageRoughness -= mix(0.12, 0.09, flight) * crest * uPlumageDetail;
          }
        #endif
        shadeFace(diffuseColor.rgb, plumageHeight, plumageRoughness, eye, beak, glint);
        shadeFeet(diffuseColor.rgb, plumageHeight, plumageRoughness, foot);
        float bare = max(eye, max(beak, foot));
        float scanDistance = plumageFillDistance();
        float revealed = plumageReveal(scanDistance);
        float paper = 1.0 - smoothstep(-0.012, 0.048, plumageWireDistance());
        diffuseColor.a *= paper + coverage * revealed;
      `)
      .replace('#include <roughnessmap_fragment>', `
        float roughnessFactor = plumageRoughness;
      `)
      .replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        vec3 shaftDir = vec3(0.0);
        #ifndef PLUMAGE_LOW
          normal = plumageBump(normal, plumageHeight, shaftDir);
        #endif
      `)
      .replace('#include <opaque_fragment>', `
        outgoingLight = lightPlumage(outgoingLight, diffuseColor.rgb, normal,
          normalize(vViewPosition), shaftDir, flight, vaneEdge, bare) + vec3(glint);
        if (uScan < 0.5) {
          outgoingLight = vec3(1.0);
        } else if (uScan < 1.0) {
          float scanBand = (1.0 - smoothstep(0.018, 0.14, scanDistance)) * plumageFillActive();
          outgoingLight *= 1.0 - scanBand * 0.48;
          outgoingLight += vec3(0.34, 0.002, 0.16) * scanBand * (0.3 + vaneEdge);
        }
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

  const options = {
    side: DoubleSide, fog: false,
    transparent: true, alphaTest: 0.001, forceSinglePass: true
  }
  const low = new MeshLambertMaterial(options)
  low.defines = { PLUMAGE_LOW: 1 }
  low.customProgramCacheKey = () => 'ksm-canary-feathers-low'
  low.onBeforeCompile = compile
  resources.push(low)
  const material = quality === 'low' ? low : new MeshStandardMaterial({ ...options, roughness: 0.87 })
  if (material !== low) {
    material.customProgramCacheKey = () => 'ksm-canary-feathers-high'
    material.onBeforeCompile = compile
    resources.push(material)
    Object.defineProperty(material.userData, 'reflectionMaterial', { value: low })
  }
  Object.defineProperty(low.userData, 'reflectionMaterial', { value: low })
  const contours = []
  for (const mesh of meshes) {
    if (!mesh.isSkinnedMesh) continue
    mesh.geometry = prepareFeatherGeometry(mesh, size.z)
    if (quality !== 'low') contours.push(makeContourShells(resources, mesh, shaderUniforms, restVertex))
  }

  return { material, uniforms, contours }
}
