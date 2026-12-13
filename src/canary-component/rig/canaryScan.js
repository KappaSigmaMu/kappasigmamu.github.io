// @ts-nocheck
import { Box3, BufferAttribute, DoubleSide, MeshBasicMaterial, SkinnedMesh, Vector3 } from 'three'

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
    return smoothstep(0.0, 0.035, plumageWireProgress())
      * (1.0 - smoothstep(0.84, 1.0, plumageFillProgress()));
  }

  float plumageFillActive() {
    float fill = plumageFillProgress();
    return smoothstep(0.0, 0.035, fill) * (1.0 - smoothstep(0.84, 1.0, fill));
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

export const createScan = (resources, meshes, { uScan, uGlitch, uGlitchTime, uSwapFit, quality = 'high' }) => {
  const bounds = new Box3()
  for (const mesh of meshes) {
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox()
    bounds.union(mesh.geometry.boundingBox)
  }
  const size = bounds.getSize(new Vector3())
  const seeds = [
    [0.5, 0.76, 0.88], [0.22, 0.58, 0.56],
    [0.78, 0.58, 0.56], [0.5, 0.34, 0.18]
  ].map(([x, y, z]) => new Vector3(
    bounds.min.x + size.x * x, bounds.min.y + size.y * y, bounds.min.z + size.z * z
  ))
  let earliest = Infinity
  let latest = -Infinity
  const point = new Vector3()
  for (const mesh of meshes) {
    if (!mesh.isSkinnedMesh) continue
    const { position } = mesh.geometry.attributes
    const arrival = new Float32Array(position.count)
    for (let i = 0; i < position.count; i += 1) {
      point.fromBufferAttribute(position, i)
      let distance = Infinity
      for (let seed = 0; seed < seeds.length; seed += 1) {
        distance = Math.min(distance, point.distanceTo(seeds[seed]) / size.z + seed * 0.018)
      }
      const noise = Math.sin(point.x / size.z * 27 + point.z / size.z * 19)
        * Math.sin(point.y / size.z * 23 - point.z / size.z * 13) * 0.024
      arrival[i] = distance + noise
      earliest = Math.min(earliest, arrival[i])
      latest = Math.max(latest, arrival[i])
    }
    mesh.geometry.setAttribute('scanArrival', new BufferAttribute(arrival, 1))
  }
  for (const mesh of meshes) {
    if (!mesh.isSkinnedMesh) continue
    const arrival = mesh.geometry.attributes.scanArrival.array
    for (let i = 0; i < arrival.length; i += 1) {
      arrival[i] = 0.045 + (arrival[i] - earliest) / (latest - earliest) * 0.72
    }
  }

  const wireMaterial = new MeshBasicMaterial({
    transparent: true, depthWrite: false, polygonOffset: true,
    polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    toneMapped: false, side: DoubleSide, fog: false
  })
  wireMaterial.customProgramCacheKey = () => `ksm-canary-discovery-${quality}`
  wireMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uScan = uScan
    shader.uniforms.uGlitch = uGlitch
    shader.uniforms.uGlitchTime = uGlitchTime
    shader.uniforms.uSwapFit = uSwapFit
    shader.uniforms.uBoundsMin = { value: bounds.min }
    shader.uniforms.uBoundsDepth = { value: size.z }
    shader.vertexShader = `
      uniform float uGlitch;
      uniform float uGlitchTime;
      uniform float uSwapFit;
      uniform vec3 uBoundsMin;
      uniform float uBoundsDepth;
      attribute vec3 swapFit;
      attribute vec3 barycentric;
      attribute float scanArrival;
      attribute float scanTint;
      varying vec3 vBarycentric;
      varying float vScanArrival;
      varying float vScanTint;
      varying vec3 vScanViewPosition;
      varying float vNormY;
      ${shader.vertexShader}
    `.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vBarycentric = barycentric;
      vScanArrival = scanArrival;
      vScanTint = scanTint;
      vNormY = (position.y - uBoundsMin.y) / max(uBoundsDepth, 0.001);
      if (uGlitch > 0.001) {
        float gTick = floor(uGlitchTime * 28.0);
        float gBand = floor(vNormY * 11.0 + gTick * 0.43);
        float gRand = fract(sin(gBand * 127.1 + gTick * 311.7) * 43758.5453);
        float gShift = (gRand - 0.5) * 2.0 * step(1.0 - uGlitch * 0.75, gRand) * uGlitch * uBoundsDepth * 0.09;
        transformed.x += gShift;
      }
    `).replace('#include <skinning_vertex>', `
      #include <skinning_vertex>
      transformed += swapFit * uSwapFit;
    `).replace('#include <project_vertex>', `
      #include <project_vertex>
      vScanViewPosition = mvPosition.xyz;
    `)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${scanPars}
        varying vec3 vBarycentric;
        varying float vScanTint;
        varying vec3 vScanViewPosition;
        varying float vNormY;
      `)
      .replace('#include <opaque_fragment>', `
        float wireDistance = plumageWireDistance();
        float fillDistance = plumageFillDistance();
        float wireFront = exp(-pow2(wireDistance / 0.07));
        float fillFront = exp(-pow2(fillDistance / 0.07)) * plumageFillActive();
        float front = max(wireFront, fillFront);
        float discovered = smoothstep(-0.055, 0.01, wireDistance);
        float trail = 1.0 - smoothstep(0.14, 0.38, fillDistance);
        float scanActive = plumageWireActive();
        float envelope = max(wireFront, discovered * trail) * scanActive;

        float gBand = glitchBandMask(vNormY);
        float fullWire = smoothstep(0.72, 0.95, uGlitch);
        float glitchWire = max(uGlitch * max(0.35, gBand), fullWire);
        float combinedEnvelope = max(envelope, glitchWire);

        vec3 gradient = sqrt(pow2(dFdx(vBarycentric)) + pow2(dFdy(vBarycentric)));
        vec3 altitude = 1.0 / max(gradient, vec3(0.00001));
        vec3 pixels = vBarycentric * altitude;
        float spacing = min(altitude.x, min(altitude.y, altitude.z));
        vec3 faceNormal = normalize(cross(dFdx(vScanViewPosition), dFdy(vScanViewPosition)));
        float facing = abs(dot(faceNormal, normalize(vScanViewPosition)));
        float contour = 1.0 - smoothstep(0.08, 0.30, facing);
        float baseDensity = mix(smoothstep(2.0, 5.5, spacing), 1.0, contour);
        float density = mix(baseDensity, 1.0, clamp(uGlitch * 1.4, 0.0, 1.0));
        float edgeDistance = min(pixels.x, min(pixels.y, pixels.z));
        float lineWidth = mix(0.85, 0.95, clamp(uGlitch, 0.0, 1.0));
        float line = 1.0 - smoothstep(0.2, lineWidth, edgeDistance);
        float nodeDistance = min(max(pixels.x, pixels.y),
          min(max(pixels.y, pixels.z), max(pixels.z, pixels.x)));
        float node = (1.0 - smoothstep(0.55, 1.05, nodeDistance))
          * step(0.86, vScanTint) * max(front, glitchWire) * smoothstep(5.0, 11.0, spacing);
        float ink = max(line * density, node) * combinedEnvelope;
        float whiteSurface = (1.0 - discovered) * (1.0 - step(0.99, uScan)) * (1.0 - step(0.01, uGlitch));
        float blackSurface = discovered * (1.0 - smoothstep(0.025, 0.12, fillDistance)) * scanActive;
        float glitchDark = glitchWire * gBand * 0.45;
        diffuseColor.a = clamp(max(max(whiteSurface + blackSurface, glitchDark), ink), 0.0, 1.0);
        if (diffuseColor.a < 0.003) discard;
        vec3 cyan = vec3(0.004, 1.0, 1.0);
        vec3 magenta = vec3(0.902, 0.0, 0.478);
        float tintFlip = fract(vScanTint + floor(uGlitchTime * 22.0) * 0.37 * step(0.01, uGlitch));
        vec3 edgeColor = mix(cyan, magenta, step(0.5, tintFlip));
        outgoingLight = (vec3(whiteSurface) + vec3(0.002) * max(blackSurface, glitchDark)
          + edgeColor * ink * (1.35 + max(front, glitchWire) * 1.45)) / diffuseColor.a;
        #include <opaque_fragment>
      `)
  }
  resources.push(wireMaterial)
  const wires = []
  const sources = []
  for (const mesh of meshes) {
    if (!mesh.isSkinnedMesh) continue
    const geometry = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone()
    const count = geometry.attributes.position.count
    const tint = new Float32Array(count)
    const position = geometry.attributes.position
    for (let i = 0; i < count; i += 1) {
      point.fromBufferAttribute(position, i).sub(bounds.min).divideScalar(size.z)
      tint[i] = 0.5 + 0.5 * Math.sin(point.x * 19 + point.z * 13)
        * Math.cos(point.y * 15 - point.z * 8)
    }
    geometry.setAttribute('barycentric', geometry.attributes.scanCoarseBarycentric)
    geometry.setAttribute('scanTint', new BufferAttribute(tint, 1))
    resources.push(geometry)
    const wire = new SkinnedMesh(geometry, wireMaterial)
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
      wire.visible = active && source.visible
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
  return { wires, uniforms: { uScan, uGlitch, uGlitchTime }, setScan, setGlitch, dispose }
}
