// @ts-nocheck
import { Box3, BufferAttribute, DoubleSide, MeshBasicMaterial, SkinnedMesh, Vector3 } from 'three'
import { createFacetUniforms, facetPars, setFacetWater } from './facetMirror'

export const scanPars = /* glsl */ `
  uniform float uScan;
  uniform float uGlitch;
  uniform float uGlitchTime;
  varying float vScanArrival;

  // uScan runs two passes: 0..0.5 sweeps the wireframe over the white bird, 0.5..1 fills the
  // plumage in under it.
  float plumageWireProgress() {
    return clamp(uScan * 2.0, 0.0, 1.0);
  }

  float plumageFillProgress() {
    return clamp(uScan * 2.0 - 1.0, 0.0, 1.0);
  }

  float plumageWireDistance() {
    return plumageWireProgress() - vScanArrival;
  }

  float plumageFillDistance() {
    return plumageFillProgress() - vScanArrival;
  }

  float plumageWireActive() {
    return smoothstep(0.0, 0.04, plumageWireProgress())
      * (1.0 - smoothstep(0.96, 1.0, plumageFillProgress()));
  }

  float plumageFillActive() {
    float fill = plumageFillProgress();
    return smoothstep(0.0, 0.04, fill) * (1.0 - smoothstep(0.96, 1.0, fill));
  }

  float plumageReveal(float distanceBehind) {
    return smoothstep(-0.012, 0.054, distanceBehind);
  }

  float glitchHash(float n) {
    return fract(sin(n * 127.1 + 311.7) * 43758.5453123);
  }

  // Brand-book horizontal slice mask: returns 1 inside glitching strata.
  float glitchBandMask(float yCoord) {
    if (uGlitch <= 0.001) return 0.0;
    float tick = floor(uGlitchTime * 28.0);
    float bandA = floor(yCoord * 9.0 + tick * 0.37);
    float bandB = floor(yCoord * 23.0 - tick * 0.71);
    float rA = glitchHash(bandA + tick * 13.7);
    float rB = glitchHash(bandB + tick * 29.3);
    float hitA = step(1.0 - uGlitch * 0.85, rA);
    float hitB = step(1.0 - uGlitch * 0.65, rB);
    return clamp(max(hitA, hitB), 0.0, 1.0);
  }
`

export const createScan = (resources, meshes, {
  uScan, uGlitch, uGlitchTime, uMaxDpr = { value: 0 }, quality = 'high'
}) => {
  const bounds = new Box3()
  for (const mesh of meshes) {
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox()
    bounds.union(mesh.geometry.userData.plumageBounds || mesh.geometry.boundingBox)
  }
  const size = bounds.getSize(new Vector3())
  const midline = bounds.min.x + size.x * 0.5
  let earliest = Infinity
  let latest = -Infinity
  const point = new Vector3()
  for (const mesh of meshes) {
    if (!mesh.isSkinnedMesh) continue
    const { position } = mesh.geometry.attributes
    const arrival = new Float32Array(position.count)
    for (let i = 0; i < position.count; i += 1) {
      point.fromBufferAttribute(position, i)
      // A bowed front opens at the crown, wraps both shoulders, then runs down the tail.
      const side = Math.abs(point.x - midline) / size.z
      const drop = 0.56 - (point.y - bounds.min.y) / size.z
      const aft = 0.92 - (point.z - bounds.min.z) / size.z
      arrival[i] = Math.sqrt(aft * aft + 0.72 * drop * drop + 1.35 * side * side)
        + 0.22 * aft + 0.12 * drop
      earliest = Math.min(earliest, arrival[i])
      latest = Math.max(latest, arrival[i])
    }
    mesh.geometry.setAttribute('scanArrival', new BufferAttribute(arrival, 1))
  }
  for (const mesh of meshes) {
    if (!mesh.isSkinnedMesh) continue
    const arrival = mesh.geometry.attributes.scanArrival.array
    for (let i = 0; i < arrival.length; i += 1) {
      arrival[i] = 0.085 + (arrival[i] - earliest) / (latest - earliest) * 0.735
    }
  }

  const facetUniforms = createFacetUniforms()
  const uWireStyle = { value: 2 }
  const wireMaterial = new MeshBasicMaterial({
    transparent: true, depthWrite: true,
    toneMapped: false, side: DoubleSide, forceSinglePass: true, fog: false
  })
  Object.defineProperty(wireMaterial.userData, 'facetUniforms', { value: facetUniforms })
  const setWireStyle = (style = 'mirror', water = null) => {
    uWireStyle.value = style === 'mirror' ? 2 : style === 'hidden-line' ? 1 : 0
    wireMaterial.depthWrite = uWireStyle.value !== 0
    setFacetWater(facetUniforms, style === 'mirror' ? water : null)
  }
  wireMaterial.customProgramCacheKey = () => `ksm-canary-discovery-${quality}`
  wireMaterial.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, facetUniforms)
    shader.uniforms.uWireStyle = uWireStyle
    shader.uniforms.uMaxDpr = uMaxDpr
    shader.uniforms.uScan = uScan
    shader.uniforms.uGlitch = uGlitch
    shader.uniforms.uGlitchTime = uGlitchTime
    shader.uniforms.uBoundsMin = { value: bounds.min }
    shader.uniforms.uBoundsDepth = { value: size.z }
    shader.vertexShader = `
      uniform float uMaxDpr;
      uniform float uGlitch;
      uniform float uGlitchTime;
      uniform vec3 uBoundsMin;
      uniform float uBoundsDepth;
      attribute vec3 scanCoarseBarycentric;
      attribute float scanArrival;
      varying vec3 vBarycentric;
      varying float vScanArrival;
      varying vec3 vScanViewPosition;
      varying float vNormY;
      ${shader.vertexShader}
    `.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vBarycentric = scanCoarseBarycentric;
      vScanArrival = scanArrival;
      vNormY = (position.y - uBoundsMin.y) / max(uBoundsDepth, 0.001);
      if (uGlitch > 0.001) {
        float gTick = floor(uGlitchTime * 28.0);
        float gBand = floor(vNormY * 11.0 + gTick * 0.43);
        float gRand = fract(sin(gBand * 127.1 + gTick * 311.7) * 43758.5453);
        float gShift = (gRand - 0.5) * 2.0 * step(1.0 - uGlitch * 0.75, gRand) * uGlitch * uBoundsDepth * 0.07;
        transformed.x += gShift;
      }
    `).replace('#include <project_vertex>', `
      #include <project_vertex>
      vScanViewPosition = mvPosition.xyz;
      // Cancel perspective interpolation for screen-space edge distances.
      if (uMaxDpr > 0.0) vBarycentric *= gl_Position.w;
    `)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${scanPars}
        ${facetPars}
        uniform int uWireStyle;
        uniform float uMaxDpr;
        varying vec3 vBarycentric;
        varying vec3 vScanViewPosition;
        varying float vNormY;

        float scanFilament(float d, float width, float pixel) {
          return (1.0 - smoothstep(width, width + pixel, abs(d))) * width / max(width, pixel);
        }
      `)
      .replace('#include <opaque_fragment>', `
        float wireDistance = plumageWireDistance();
        float fillDistance = plumageFillDistance();
        float d = uScan < 0.5 ? wireDistance : fillDistance;
        float pixel = clamp(fwidth(d), 0.001, 0.035);
        float scanActive = plumageWireActive();
        float front = smoothstep(-0.018, 0.028, wireDistance) * scanActive;
        float envelope = front * (1.0 - smoothstep(0.012, 0.104, fillDistance));
        float core = scanFilament(d, 0.007, pixel);
        float halo = 1.0 - smoothstep(0.0, 0.043, abs(d));
        float wake = smoothstep(0.0, 0.024, d) * (1.0 - smoothstep(0.024, 0.138, d));
        float tracer = scanFilament(d + 0.036, 0.0025, pixel);
        ${quality === 'low' ? 'if (uMaxDpr > 0.0)' : ''}
          tracer += 0.45 * scanFilament(d + 0.061, 0.0015, pixel);

        float gBand = glitchBandMask(vNormY);
        float fullWire = smoothstep(0.72, 0.95, uGlitch);
        float glitchWire = max(uGlitch * max(0.35, gBand), fullWire);
        float combinedEnvelope = max(envelope, glitchWire);

        bool maxDetail = uMaxDpr > 0.0;
        vec3 bary = maxDetail ? vBarycentric * gl_FragCoord.w : vBarycentric;
        vec3 bx = dFdx(bary), by = dFdy(bary);
        vec3 gradient = ${quality === 'low' ? 'maxDetail ? sqrt(pow2(bx) + pow2(by)) : abs(bx) + abs(by)' : 'sqrt(pow2(bx) + pow2(by))'};
        vec3 altitude = 1.0 / max(gradient, vec3(0.00001));
        vec3 pixels = bary * altitude;
        float spacing = min(altitude.x, min(altitude.y, altitude.z));
        vec3 faceNormal = normalize(cross(dFdx(vScanViewPosition), dFdy(vScanViewPosition)));
        vec3 incident = normalize(vScanViewPosition);
        float facing = clamp(abs(dot(faceNormal, incident)), 0.0, 1.0);
        float contour = 1.0 - smoothstep(0.08, 0.30, facing);
        float density = mix(smoothstep(1.3, 4.8, spacing), 1.0, max(contour, glitchWire));
        float edgeDistance = min(pixels.x, min(pixels.y, pixels.z));
        float line;
        float bevel = 0.0;
        vec2 bevelDir = vec2(0.0);
        if (maxDetail) {
          // Scale the stroke in CSS pixels, but filter its boundary in device pixels.
          float radius = max(0.5, (0.43 + 0.16 * contour) * uMaxDpr);
          float aa = 0.62;
          line = 1.0 - smoothstep(radius - aa, radius + aa, edgeDistance);
          if (uWireStyle != 0) {
            float shoulder = radius + 0.85 * uMaxDpr;
            vec3 weights = 1.0 - smoothstep(vec3(radius), vec3(shoulder), pixels);
            vec3 slope = weights * altitude;
            bevelDir = -vec2(dot(bx, slope), dot(by, slope));
            bevel = (1.0 - smoothstep(radius, shoulder, edgeDistance)) * density;
          }
        } else {
          line = 1.0 - smoothstep(0.14, 0.9, edgeDistance);
        }
        float ink = line * density * combinedEnvelope;
        float pulse = (core + 0.32 * halo + 0.58 * tracer) * scanActive;
        float afterglow = wake * (0.26 + 0.38 * line * density) * scanActive;
        float glitchDark = glitchWire * gBand * 0.45;
        // Keep the facet opaque until the underlying fill has reached full coverage.
        float facet = uWireStyle == 0 ? 0.0 : front * (1.0 - smoothstep(0.054, 0.104, fillDistance));
        diffuseColor.a = clamp(max(facet, max(ink, glitchDark)) + pulse + afterglow, 0.0, 1.0);
        if (diffuseColor.a < 0.003) discard;
        vec3 cyan = vec3(0.004, 1.0, 1.0);
        vec3 magenta = vec3(0.902, 0.0, 0.478);
        float tint = smoothstep(0.37, 0.68, vScanArrival + (0.32 - vNormY) * 0.65);
        if (uGlitch > 0.01) tint = step(0.5, fract(tint + floor(uGlitchTime * 22.0) * 0.37));
        vec3 edgeColor = mix(cyan, magenta, tint);
        vec3 faceColor = vec3(0.012, 0.015, 0.020);
        if (uWireStyle == 2) {
          if (maxDetail) {
            vec3 tilt = vec3(bevelDir, 0.0);
            faceNormal = normalize(faceNormal + 0.18 * density * tilt);
            facing = clamp(abs(dot(faceNormal, incident)), 0.0, 1.0);
          }
          vec3 ray = inverseTransformDirection(reflect(incident, faceNormal), viewMatrix);
          float fresnel = pow(1.0 - facing, 5.0);
          faceColor = facetMirror(ray, fresnel, vScanViewPosition);
        } else if (maxDetail && uWireStyle == 1) {
          float catchLight = saturate(dot(bevelDir, vec2(-0.6, 0.8)));
          faceColor += edgeColor * bevel * (0.045 + 0.14 * catchLight);
        }
        float faceWeight = max(0.0, facet - ink - pulse - afterglow);
        outgoingLight = (faceColor * faceWeight
          + edgeColor * ink * (0.86 + contour * 0.4 + glitchWire * 1.5)
          + cyan * pulse * (1.05 + core * 0.54) + magenta * afterglow * 1.35) / diffuseColor.a;
        diffuseColor.a *= opacity;
        #include <opaque_fragment>
      `)
  }
  resources.push(wireMaterial)
  const wires = []
  const sources = []
  for (const mesh of meshes) {
    if (!mesh.isSkinnedMesh) continue
    const wire = new SkinnedMesh(mesh.geometry, wireMaterial)
    wire.name = `${mesh.name}-surface-discovery`
    wire.skeleton = mesh.skeleton
    wire.bindMode = mesh.bindMode
    wire.bindMatrix.copy(mesh.bindMatrix)
    wire.bindMatrixInverse.copy(mesh.bindMatrixInverse)
    wire.morphTargetInfluences = mesh.morphTargetInfluences
    wire.frustumCulled = false
    wire.visible = false
    wire.renderOrder = mesh.renderOrder + 2
    wire.layers.mask = mesh.layers.mask
    mesh.add(wire)
    wires.push(wire)
    sources.push(mesh)
  }

  const sync = () => {
    const active = (uScan.value > 0 && uScan.value < 1) || uGlitch.value > 0.01
    for (let i = 0; i < wires.length; i += 1) {
      const wire = wires[i]
      const source = sources[i]
      wire.visible = active && source.visible && source.material !== wireMaterial
    }
  }

  const setScan = (value) => {
    uScan.value = Math.max(0, Math.min(1, value))
    sync()
  }

  const setGlitch = (strength, time = 0) => {
    uGlitch.value = Math.max(0, Math.min(1, strength))
    uGlitchTime.value = time
    sync()
  }

  const dispose = () => {
    for (const wire of wires) wire.removeFromParent()
  }
  return { wires, uniforms: { uScan, uGlitch, uGlitchTime }, setScan, setGlitch, setWireStyle, dispose }
}
