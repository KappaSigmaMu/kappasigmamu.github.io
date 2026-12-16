import { BufferAttribute, Vector3 } from 'three'

export const prepareFeatherGeometry = (mesh, depth) => {
  const geometry = mesh.geometry
  const { position, skinIndex, skinWeight } = geometry.attributes
  const bones = mesh.skeleton.bones.map(({ name }, index) => ({
    index,
    flight: /^wing_(left|right)_[ps]\d+$/.test(name) || name.startsWith('tail_fan_'),
    tail: name.startsWith('tail_fan_'),
    primary: /^wing_(left|right)_p\d+$/.test(name),
    tailCore: /^tail\d+$/.test(name),
    covert: /^wing_(left|right)_(scapula|humerus|forearm|hand|alula)$/.test(name),
    foot: /^(toe_|leg_.*_(bot0|foot))/.test(name),
    claw: /^toe_.*_1$/.test(name),
    footBounds: [Infinity, -Infinity],
    bounds: [Infinity, -Infinity, 0, Infinity]
  }))
  const owners = new Uint16Array(position.count)
  const vane = new Float32Array(position.count * 4)
  const region = new Float32Array(position.count)
  const tips = new Float32Array(position.count * 3)
  const footDetail = new Float32Array(position.count * 2)
  const contour = new Float32Array(position.count * 3)
  const tail = new Float32Array(position.count * 3)
  const point = new Vector3()
  for (let i = 0; i < position.count; i += 1) {
    let dominant = 0
    for (let j = 1; j < 4; j += 1) {
      if (skinWeight.getComponent(i, j) > skinWeight.getComponent(i, dominant)) dominant = j
    }
    const bone = bones[skinIndex.getComponent(i, dominant)]
    owners[i] = bone.index
    for (let j = 0; j < 4; j += 1) {
      if (bones[skinIndex.getComponent(i, j)].foot) region[i] += skinWeight.getComponent(i, j)
      if (bones[skinIndex.getComponent(i, j)].covert) contour[i * 3] += skinWeight.getComponent(i, j)
      if (bones[skinIndex.getComponent(i, j)].tailCore) contour[i * 3 + 1] += skinWeight.getComponent(i, j)
    }
    if (!bone.flight && !bone.foot && !bone.covert) continue
    point.fromBufferAttribute(position, i).applyMatrix4(mesh.bindMatrix)
      .applyMatrix4(mesh.skeleton.boneInverses[bone.index])
    if (bone.foot) {
      footDetail[i * 2] = point.y / depth
      bone.footBounds[0] = Math.min(bone.footBounds[0], point.y / depth)
      bone.footBounds[1] = Math.max(bone.footBounds[1], point.y / depth)
    }
    if (!bone.flight && !bone.covert) continue
    vane[i * 4] = point.x / depth
    vane[i * 4 + 1] = point.y / depth
    bone.bounds[0] = Math.min(bone.bounds[0], point.x / depth)
    bone.bounds[1] = Math.max(bone.bounds[1], point.x / depth)
    bone.bounds[2] = Math.max(bone.bounds[2], point.y / depth)
    bone.bounds[3] = Math.min(bone.bounds[3], point.y / depth)
  }
  let longestPrimary = 0
  let longestTail = 0
  const tailFrame = bones.find(bone => bone.tail).index
  for (const bone of bones) {
    if (bone.primary) longestPrimary = Math.max(longestPrimary, bone.bounds[2])
    if (bone.tail) longestTail = Math.max(longestTail, bone.bounds[2])
  }
  const flight = new Float32Array(position.count)
  for (let i = 0; i < position.count; i += 1) {
    const bone = bones[owners[i]]
    if (contour[i * 3 + 1] > 0 || bone.tail) {
      point.fromBufferAttribute(position, i).applyMatrix4(mesh.bindMatrix)
        .applyMatrix4(mesh.skeleton.boneInverses[tailFrame])
      tail[i * 3] = point.x / depth
      tail[i * 3 + 1] = Math.max(0, point.y / (depth * longestTail))
      tail[i * 3 + 2] = bone.tail ? 1 : contour[i * 3 + 1]
      contour[i * 3 + 2] = tail[i * 3 + 1]
    }
    if (bone.claw) {
      footDetail[i * 2 + 1] = Math.max(0, (footDetail[i * 2] - bone.footBounds[0])
        / Math.max(bone.footBounds[1] - bone.footBounds[0], 1e-6))
    }
    if (bone.flight || bone.covert) {
      const center = bone.tail || bone.covert ? (bone.bounds[0] + bone.bounds[1]) * 0.5 : 0
      const across = vane[i * 4] - center
      const width = across < 0 ? center - bone.bounds[0] : bone.bounds[1] - center
      vane[i * 4] = across
      const start = bone.covert ? bone.bounds[3] : 0
      vane[i * 4 + 2] = Math.max(0, (vane[i * 4 + 1] - start) / Math.max(bone.bounds[2] - start, 1e-6))
      // Keep opposite edges distinct when a triangle spans the entire web.
      vane[i * 4 + 3] = across / Math.max(width, 1e-6)
      const reach = bone.primary ? bone.bounds[2] / longestPrimary : 0
      tips[i * 3] = bone.tail ? 0.985 : bone.primary ? 0.90 + reach * 0.1 : 0.96
      tips[i * 3 + 1] = bone.tail ? 0.72 : bone.primary ? 0.58 + reach * 0.14 : 0.55
      tips[i * 3 + 2] = bone.tail ? 0.12 : bone.primary ? 0.23 : 0.17
      flight[i] = bone.flight ? 1 : 0
    }
  }
  geometry.setAttribute('plumageFlight', new BufferAttribute(flight, 1))
  geometry.setAttribute('plumageVane', new BufferAttribute(vane, 4))
  geometry.setAttribute('plumageFoot', new BufferAttribute(region, 1))
  geometry.setAttribute('plumageTip', new BufferAttribute(tips, 3))
  geometry.setAttribute('plumageFootDetail', new BufferAttribute(footDetail, 2))
  geometry.setAttribute('plumageContour', new BufferAttribute(contour, 3))
  geometry.setAttribute('plumageTail', new BufferAttribute(tail, 3))
  return geometry
}
