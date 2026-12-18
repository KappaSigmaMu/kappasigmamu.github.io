import { BufferAttribute, Vector3 } from 'three'
import { closedTail } from './closedTail.js'

// The scan needs independent face corners. Only weld normals: even a straight
// midpoint with blended skin weights can leave the original edge after posing.
export const subdivideCanary = (mesh, staticGeometry) => {
  const geometry = closedTail(mesh, staticGeometry)
  const { position, normal, skinIndex, skinWeight } = geometry.attributes
  if (!geometry.boundingBox) geometry.computeBoundingBox()
  const { min, max } = geometry.boundingBox
  const depth = max.z - min.z
  const precision = 1e6 / depth
  const groups = new Uint32Array(position.count)
  const welded = new Map()
  let groupCount = 0
  const flightBones = mesh.skeleton.bones.map(({ name }) => /^wing_(left|right)_[ps]\d+$/.test(name) || name.startsWith('tail_fan_'))
  const footBones = mesh.skeleton.bones.map(({ name }) => /^(toe_|leg_.*_(bot0|foot))/.test(name))
  for (let i = 0; i < position.count; i += 1) {
    let dominant = 0
    let foot = 0
    for (let j = 0; j < 4; j += 1) {
      if (skinWeight.getComponent(i, j) > skinWeight.getComponent(i, dominant)) dominant = j
      if (footBones[skinIndex.getComponent(i, j)]) foot += skinWeight.getComponent(i, j)
    }
    const bone = skinIndex.getComponent(i, dominant)
    const x = (position.getX(i) - min.x) / depth
    const y = (position.getY(i) - min.y) / depth
    const z = (position.getZ(i) - min.z) / depth
    const eye = Math.hypot((Math.abs(x - (max.x - min.x) / depth * 0.5) - 0.054) * 48,
      (y - 0.559) * 83, (z - 0.887) * 83)
    if (foot > 0.35 || z > 0.925 || eye < 1.15) {
      groups[i] = groupCount++
      continue
    }
    const key = `${Math.round(position.getX(i) * precision)},${Math.round(position.getY(i) * precision)},${Math.round(position.getZ(i) * precision)},${flightBones[bone] ? bone : -1}`
    let entries = welded.get(key)
    if (!entries) {
      entries = []
      welded.set(key, entries)
    }
    // Separate the two sides of thin feather vanes without retaining body face seams.
    let entry = entries.find(({ vertex }) => !flightBones[bone]
      || normal.getX(vertex) * normal.getX(i) + normal.getY(vertex) * normal.getY(i) + normal.getZ(vertex) * normal.getZ(i) > 0)
    if (!entry) {
      entry = { vertex: i, group: groupCount++ }
      entries.push(entry)
    }
    groups[i] = entry.group
  }

  const smooth = new Float32Array(groupCount * 3)
  const barycentric = new Uint8Array(position.count * 3)
  const a = new Vector3()
  const ab = new Vector3()
  const ac = new Vector3()
  for (let i = 0; i < position.count; i += 3) {
    a.fromBufferAttribute(position, i)
    ab.fromBufferAttribute(position, i + 1).sub(a)
    ac.fromBufferAttribute(position, i + 2).sub(a)
    const face = ab.cross(ac)
    for (let corner = 0; corner < 3; corner += 1) {
      const vertex = i + corner
      barycentric[vertex * 3 + corner] = 1
      const offset = groups[vertex] * 3
      smooth[offset] += face.x
      smooth[offset + 1] += face.y
      smooth[offset + 2] += face.z
    }
  }
  for (let offset = 0; offset < smooth.length; offset += 3) {
    a.fromArray(smooth, offset).normalize().toArray(smooth, offset)
  }
  for (let i = 0; i < position.count; i += 1) {
    a.fromArray(smooth, groups[i] * 3)
    if (a.lengthSq() > 0) normal.setXYZ(i, a.x, a.y, a.z)
  }
  geometry.setAttribute('scanCoarseBarycentric', new BufferAttribute(barycentric, 3))
  return geometry
}
