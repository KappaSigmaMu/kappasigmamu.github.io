import { BufferAttribute, BufferGeometry, Matrix4, Vector3 } from 'three'

// Find the corners removed when the flight fan replaced the closed tail. Round
// the rig to a fine grid and probe both neighbours on each axis: inverse-bind
// roundoff can put coincident corners on opposite sides of a cell boundary.
function matchCorners(mesh, reference) {
  const point = new Vector3()
  const cells = new Map()
  const key = (x, y, z) => (x * 131072 + y) * 131072 + z
  const precision = 10000
  for (let i = 0; i < mesh.geometry.attributes.position.count; i += 1) {
    mesh.getVertexPosition(i, point).applyMatrix4(mesh.matrixWorld).multiplyScalar(precision).round()
    cells.set(key(point.x, point.y, point.z), i)
  }
  const matches = new Int32Array(reference.count).fill(-1)
  for (let i = 0; i < reference.count; i += 1) {
    const x = Math.floor(reference.getX(i) * precision)
    const y = Math.floor(-reference.getZ(i) * precision)
    const z = Math.floor(reference.getY(i) * precision)
    for (let corner = 0; corner < 8; corner += 1) {
      const index = cells.get(key(x + (corner & 1), y + ((corner >> 1) & 1), z + (corner >> 2)))
      if (index !== undefined) {
        matches[i] = index
        break
      }
    }
  }
  return matches
}

export function closedTail(mesh, reference) {
  const source = mesh.geometry
  const { skinIndex, skinWeight } = source.attributes
  const { bones, boneInverses } = mesh.skeleton
  const fan = bones.map(bone => bone.name.startsWith('tail_fan_'))
  const tail = bones.findIndex(bone => bone.name === 'tail0')
  const { position, normal } = reference.attributes
  const matches = matchCorners(mesh, position)
  const closed = []
  for (let i = 0; i < reference.index.count; i += 3) {
    const a = reference.index.getX(i)
    const b = reference.index.getX(i + 1)
    const c = reference.index.getX(i + 2)
    if (matches[a] < 0 || matches[b] < 0 || matches[c] < 0) closed.push(a, b, c)
  }

  // Closed tail | shared body | flight cards. Both poses use one draw and
  // share the same attributes with the scan wire and shadow passes.
  const geometry = new BufferGeometry()
  const count = closed.length + source.index.count
  for (const [name, attribute] of Object.entries(source.attributes)) {
    const array = new attribute.array.constructor(count * attribute.itemSize)
    geometry.setAttribute(name, new BufferAttribute(array, attribute.itemSize, attribute.normalized))
  }
  const out = geometry.attributes
  function copyVertex(dest, src) {
    out.position.copyAt(dest, source.attributes.position, src)
    out.normal.copyAt(dest, source.attributes.normal, src)
    out.skinIndex.copyAt(dest, skinIndex, src)
    out.skinWeight.copyAt(dest, skinWeight, src)
  }

  // Keep the seam's original skin weights. New corners follow the common
  // parent of the fan cards, undoing its posed skin transform exactly once.
  const toBind = new Matrix4().multiplyMatrices(bones[tail].matrixWorld, boneInverses[tail])
    .multiply(mesh.bindMatrix).invert().multiply(new Matrix4().makeRotationX(Math.PI / 2))
  const point = new Vector3()
  for (let i = 0; i < closed.length; i += 1) {
    const vertex = closed[i]
    if (matches[vertex] >= 0) {
      copyVertex(i, matches[vertex])
      continue
    }
    point.fromBufferAttribute(position, vertex).applyMatrix4(toBind)
    out.position.setXYZ(i, point.x, point.y, point.z)
    point.fromBufferAttribute(normal, vertex).transformDirection(toBind)
    out.normal.setXYZ(i, point.x, point.y, point.z)
    out.skinIndex.setX(i, tail)
    out.skinWeight.setX(i, 1)
  }

  const isFan = vertex => {
    for (let j = 0; j < 4; j += 1) {
      if (fan[skinIndex.getComponent(vertex, j)] && skinWeight.getComponent(vertex, j) > 0) return true
    }
    return false
  }
  let bodyEnd = closed.length
  let cards = count
  for (let i = 0; i < source.index.count; i += 3) {
    const a = source.index.getX(i)
    const b = source.index.getX(i + 1)
    const c = source.index.getX(i + 2)
    const card = isFan(a) || isFan(b) || isFan(c)
    if (card) cards -= 3
    const dest = card ? cards : bodyEnd
    copyVertex(dest, a)
    copyVertex(dest + 1, b)
    copyVertex(dest + 2, c)
    if (!card) bodyEnd += 3
  }
  geometry.setDrawRange(0, bodyEnd)
  geometry.userData.restRange = { start: 0, count: bodyEnd }
  geometry.userData.flightRange = { start: closed.length, count: source.index.count }
  return geometry
}
