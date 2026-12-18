// @ts-nocheck
import { BufferGeometry, MeshLambertMaterial, SkinnedMesh } from 'three'
import { scanPars } from './canaryScan'

const contourVertex = /* glsl */ `
  #include <begin_vertex>
  vec3 contourP = (position - uPlumageMin) / uPlumageDepth;
  vec3 contourFlow = vec3(0.0, -0.46, -0.89);
  vec3 contourTangent = contourFlow - normal * dot(normal, contourFlow);
  float contourLift = mix(0.0023, 0.0011, smoothstep(0.75, 0.92, contourP.z));
  contourLift *= 1.0 - smoothstep(0.02, 0.45, max(plumageContour.x, plumageContour.y));
  transformed += (normal + contourTangent * 0.62) * contourLift * uPlumageDepth * uPlumageDetail;
`

const contourFragment = /* glsl */ `
  vec3 p = vPlumagePosition;
  float side = abs(p.x - uPlumageExtent.x * 0.5);
  vec3 eye = (vec3(side, p.y, p.z) - vec3(0.054, 0.559, 0.887)) * vec3(48.0, 83.0, 83.0);
  float soft = smoothstep(1.2, 2.3, dot(eye, eye)) * (1.0 - smoothstep(0.914, 0.926, p.z));
  soft *= 1.0 - smoothstep(0.02, 0.45, max(vPlumageContour.x, vPlumageContour.y));
  float facing = abs(dot(normalize(vNormal), normalize(vViewPosition)));
  float rim = (0.32 + 0.68 * smoothstep(0.0, 0.10, facing))
    * (1.0 - smoothstep(0.09, 0.32, facing));
  float reveal = plumageReveal(plumageFillDistance());
  float veil = rim * soft * reveal * uPlumageDetail * (1.0 - smoothstep(0.0, 0.35, uGlitch));

  // Keep the photograph elongated along the same neck-to-back sweep as the lifted tips.
  vec2 uv = vec2(0.89 * p.y - 0.46 * p.z + 0.62 * p.x, -0.89 * p.z - 0.46 * p.y);
  uv = uv * vec2(6.8, 1.65) + vec2(0.35, 0.17);
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  // Measure scale along the silhouette, not across its foreshortened surface.
  vec3 px = dFdx(p), py = dFdy(p);
  vec3 area = cross(px, py);
  float footprint = dot(area, area) / max(dot(px, px) + dot(py, py), 1e-12);
  float resolved = 1.0 - smoothstep(0.000001, 0.000016, footprint);
  veil *= resolved;
  if (veil < 0.004) discard;
  float fibers = textureGrad(uDownTexture, uv, dx, dy).r;
  float contrast = resolved * (1.0 - smoothstep(0.0004, 0.0036, dot(dx, dx) + dot(dy, dy)));
  float coverage = mix(0.075, 0.025 + 0.17 * smoothstep(0.43, 0.64, fibers), contrast);
  if (uMaxDpr > 0.0) {
    // Break the veil into narrow tufts. The broad texture groups the finer
    // hairs; both fall back to their average at grazing angles.
    vec2 stretch = vec2(2.7, 0.78);
    float tufts = textureGrad(uDownTexture, uv * stretch, dx * stretch, dy * stretch).r;
    float strand = smoothstep(0.45, 0.59, mix(fibers, tufts, 0.62));
    coverage = mix(0.085, 0.01 + 0.29 * strand * strand, contrast);
  }
  diffuseColor.a *= veil * coverage;
  diffuseColor.rgb *= mix(vec3(0.99, 0.80, 0.23), vec3(1.0, 0.74, 0.045), smoothstep(0.26, 0.51, p.y));
`

export const makeContourShells = (resources, mesh, uniforms, restVertex) => {
  const geometry = new BufferGeometry()
  geometry.attributes = mesh.geometry.attributes
  const { position, plumageFlight, plumageFoot, plumageContour } = geometry.attributes
  const source = mesh.geometry.index
  const count = source ? source.count : position.count
  const indices = []
  const hard = i => plumageFlight.getX(i) > 0.1 || plumageFoot.getX(i) > 0.2
    || plumageContour.getX(i) > 0.45 || plumageContour.getY(i) > 0.45
  for (let i = 0; i < count; i += 3) {
    const a = source ? source.getX(i) : i
    const b = source ? source.getX(i + 1) : i + 1
    const c = source ? source.getX(i + 2) : i + 2
    if (!hard(a) && !hard(b) && !hard(c)) indices.push(a, b, c)
  }
  geometry.setIndex(indices)

  const material = new MeshLambertMaterial({ transparent: true, depthWrite: false, fog: false })
  material.customProgramCacheKey = () => 'ksm-canary-contour-veil'
  material.onBeforeCompile = shader => {
    restVertex(shader, uniforms)
    shader.vertexShader = `uniform float uPlumageDetail;\n${shader.vertexShader}`
      .replace('#include <begin_vertex>', contourVertex)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `
        #include <common>
        ${scanPars}
        uniform vec3 uPlumageExtent;
        uniform float uPlumageDetail;
        uniform float uMaxDpr;
        uniform sampler2D uDownTexture;
        varying vec3 vPlumagePosition;
        varying vec3 vPlumageContour;
      `)
      .replace('#include <color_fragment>', contourFragment)
  }

  const shell = new SkinnedMesh(geometry, material)
  shell.name = 'contour-plumage-1'
  shell.skeleton = mesh.skeleton
  shell.bindMatrix.copy(mesh.bindMatrix)
  shell.bindMatrixInverse.copy(mesh.bindMatrixInverse)
  shell.bindMode = mesh.bindMode
  shell.frustumCulled = false
  shell.renderOrder = mesh.renderOrder + 1
  mesh.add(shell)
  resources.push(geometry, material)
  return shell
}
