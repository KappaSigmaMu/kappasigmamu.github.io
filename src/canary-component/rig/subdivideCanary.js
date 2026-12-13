import { BufferAttribute, BufferGeometry, Vector3 } from 'three'

// One interpolating PN-triangle split in bind space; the rig and original landmarks stay intact.
export const subdivideCanary = mesh => {
  const source = mesh.geometry
  const { position, normal, skinIndex, skinWeight } = source.attributes
  const index = source.index
  const count = index ? index.count : position.count
  source.computeBoundingBox()
  const { min, max } = source.boundingBox
  const depth = max.z - min.z
  const precision = 1e6 / depth
  const groups = new Uint32Array(position.count)
  const hard = new Uint8Array(position.count)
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
    hard[i] = foot > 0.35 || z > 0.925 || eye < 1.15 ? 1 : 0
    if (hard[i]) {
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
  const smooth = new Float32Array((position.count + count) * 3)
  const accumulate = (p, a, b, c, ga, gb, gc) => {
    const abx = p.getX(b) - p.getX(a)
    const aby = p.getY(b) - p.getY(a)
    const abz = p.getZ(b) - p.getZ(a)
    const acx = p.getX(c) - p.getX(a)
    const acy = p.getY(c) - p.getY(a)
    const acz = p.getZ(c) - p.getZ(a)
    const nx = aby * acz - abz * acy
    const ny = abz * acx - abx * acz
    const nz = abx * acy - aby * acx
    for (const group of [ga, gb, gc]) {
      smooth[group * 3] += nx
      smooth[group * 3 + 1] += ny
      smooth[group * 3 + 2] += nz
    }
  }
  for (let i = 0; i < count; i += 3) {
    const a = index ? index.getX(i) : i
    const b = index ? index.getX(i + 1) : i + 1
    const c = index ? index.getX(i + 2) : i + 2
    accumulate(position, a, b, c, groups[a], groups[b], groups[c])
  }
  for (let i = 0; i < groupCount; i += 1) {
    const offset = i * 3
    const length = Math.hypot(smooth[offset], smooth[offset + 1], smooth[offset + 2]) || 1
    for (let axis = 0; axis < 3; axis += 1) smooth[offset + axis] /= length
  }
  const geometry = new BufferGeometry()
  const attributes = Object.entries(source.attributes).filter(([name]) => name !== 'skinIndex' && name !== 'skinWeight')
  const vertices = count * 2
  for (const [name, attribute] of attributes) {
    geometry.setAttribute(name, new BufferAttribute(new Float32Array(vertices * attribute.itemSize), attribute.itemSize))
  }
  const joints = new Uint16Array(vertices * 4)
  const weights = new Float32Array(vertices * 4)
  const barycentric = new Float32Array(vertices * 3)
  const outputGroups = new Uint32Array(vertices)
  const triangles = new Uint32Array(count * 4)
  const edgeGroups = new Map()
  const jointIds = new Uint16Array(8)
  const jointWeights = new Float32Array(8)
  const corners = new Uint32Array(3)
  const pairs = [[0, 0], [1, 1], [2, 2], [0, 1], [1, 2], [2, 0]]
  const children = [0, 3, 5, 3, 1, 4, 5, 4, 2, 3, 4, 5]
  const outputPosition = geometry.attributes.position
  for (let face = 0; face < count / 3; face += 1) {
    for (let corner = 0; corner < 3; corner += 1) corners[corner] = index ? index.getX(face * 3 + corner) : face * 3 + corner
    for (let local = 0; local < 6; local += 1) {
      const [ca, cb] = pairs[local]
      const a = corners[ca]
      const b = corners[cb]
      const vertex = face * 6 + local
      for (const [name, attribute] of attributes) {
        const output = geometry.attributes[name]
        for (let axis = 0; axis < attribute.itemSize; axis += 1) {
          output.setComponent(vertex, axis, (attribute.getComponent(a, axis) + attribute.getComponent(b, axis)) * 0.5)
        }
      }
      barycentric[vertex * 3 + ca] += 0.5
      barycentric[vertex * 3 + cb] += 0.5
      if (a === b) {
        outputGroups[vertex] = groups[a]
      } else {
        const ga = groups[a]
        const gb = groups[b]
        const key = Math.min(ga, gb) * position.count + Math.max(ga, gb)
        let group = edgeGroups.get(key)
        if (group === undefined) {
          group = groupCount++
          edgeGroups.set(key, group)
        }
        outputGroups[vertex] = group
        if (!hard[a] && !hard[b]) {
          let da = 0
          let db = 0
          for (let axis = 0; axis < 3; axis += 1) {
            const delta = position.getComponent(b, axis) - position.getComponent(a, axis)
            da += delta * smooth[ga * 3 + axis]
            db -= delta * smooth[gb * 3 + axis]
          }
          for (let axis = 0; axis < 3; axis += 1) {
            outputPosition.setComponent(vertex, axis, outputPosition.getComponent(vertex, axis)
              - (da * smooth[ga * 3 + axis] + db * smooth[gb * 3 + axis]) * 0.125)
          }
        }
      }
      let influences = 0
      for (let parent = 0; parent < 2; parent += 1) {
        const sourceVertex = parent === 0 ? a : b
        for (let slot = 0; slot < 4; slot += 1) {
          const weight = skinWeight.getComponent(sourceVertex, slot) * 0.5
          if (weight === 0) continue
          const joint = skinIndex.getComponent(sourceVertex, slot)
          let target = 0
          while (target < influences && jointIds[target] !== joint) target += 1
          if (target === influences) {
            jointIds[influences] = joint
            jointWeights[influences++] = 0
          }
          jointWeights[target] += weight
        }
      }
      let total = 0
      for (let slot = 0; slot < Math.min(4, influences); slot += 1) {
        let largest = 0
        for (let candidate = 1; candidate < influences; candidate += 1) {
          if (jointWeights[candidate] > jointWeights[largest]) largest = candidate
        }
        joints[vertex * 4 + slot] = jointIds[largest]
        weights[vertex * 4 + slot] = jointWeights[largest]
        total += jointWeights[largest]
        jointWeights[largest] = 0
      }
      for (let slot = 0; slot < 4; slot += 1) weights[vertex * 4 + slot] /= total
    }
    for (let i = 0; i < children.length; i += 1) triangles[face * 12 + i] = face * 6 + children[i]
  }
  const headBones = mesh.skeleton.bones.map(({ name }) => /^head|^jaw$/.test(name))
  const point = new Vector3()
  const baseX = (min.x + max.x) * 0.5
  const baseY = min.y + depth * 0.53
  const baseZ = min.z + depth * 0.925
  for (let i = 0; i < vertices; i += 1) {
    point.fromBufferAttribute(outputPosition, i)
    let head = 0
    for (let slot = 0; slot < 4; slot += 1) {
      const bone = joints[i * 4 + slot]
      const weight = weights[i * 4 + slot]
      if (headBones[bone]) head += weight
    }
    const beak = Math.max(0, Math.min(1, (point.z - baseZ) / (depth * 0.02)))
    const shrink = 0.23 * head * beak * beak * (3 - 2 * beak)
    outputPosition.setXYZ(i,
      point.x - (point.x - baseX) * shrink,
      point.y - (point.y - baseY) * shrink,
      point.z - (point.z - baseZ) * shrink)
  }
  smooth.fill(0)
  for (let i = 0; i < triangles.length; i += 3) {
    const a = triangles[i]
    const b = triangles[i + 1]
    const c = triangles[i + 2]
    accumulate(outputPosition, a, b, c, outputGroups[a], outputGroups[b], outputGroups[c])
  }
  const outputNormal = geometry.attributes.normal
  for (let i = 0; i < vertices; i += 1) {
    const group = outputGroups[i] * 3
    const length = Math.hypot(smooth[group], smooth[group + 1], smooth[group + 2])
    if (length > 0) outputNormal.setXYZ(i, smooth[group] / length, smooth[group + 1] / length, smooth[group + 2] / length)
  }
  geometry.setAttribute('skinIndex', new BufferAttribute(joints, 4))
  geometry.setAttribute('skinWeight', new BufferAttribute(weights, 4))
  geometry.setAttribute('scanCoarseBarycentric', new BufferAttribute(barycentric, 3))
  geometry.setIndex(new BufferAttribute(triangles, 1))
  geometry.userData.plumageBounds = source.boundingBox.clone()
  geometry.computeBoundingBox()
  geometry.computeBoundingSphere()
  return geometry
}
