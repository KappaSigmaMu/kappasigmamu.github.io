// Member placement on the 3D canary: real, distinct mesh vertices spread evenly over the
// surface, with the body favoured and the feet almost never picked.

// Fraction of the bird's height, from the toes, that counts as legs and feet.
const FEET_TOP = 0.1
const BODY_START = 0.24
// Feet keep only this weight, so even hundreds of members land on the body first.
const FEET_WEIGHT = 0.04
// Vertices in tiny triangles (eyes, beak creases) are dense; damp them rather than skip.
const MIN_AREA_WEIGHT = 0.3
const QUANTIZE = 1e4

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

// Up in stage space is raw Z times signs[2] (see CanaryNodes).
// Returns vertex indices in pick order. Farthest-point order means a prefix is the same pick
// for any count, so members keep their spots as the count grows. The result is shorter than
// `count` when the mesh has fewer distinct vertices.
function pickBodyVertices(geometry, count, signs = [1, 1, -1]) {
  const pos = geometry.attributes.position
  const n = pos.count
  if (!n || count <= 0) return []

  // Area around each vertex, a third of each touching triangle.
  const area = new Float64Array(n)
  const index = geometry.index
  const corners = index ? index.count : n
  for (let i = 0; i + 2 < corners; i += 3) {
    const a = index ? index.getX(i) : i
    const b = index ? index.getX(i + 1) : i + 1
    const c = index ? index.getX(i + 2) : i + 2
    const ux = pos.getX(b) - pos.getX(a)
    const uy = pos.getY(b) - pos.getY(a)
    const uz = pos.getZ(b) - pos.getZ(a)
    const vx = pos.getX(c) - pos.getX(a)
    const vy = pos.getY(c) - pos.getY(a)
    const vz = pos.getZ(c) - pos.getZ(a)
    const cx = uy * vz - uz * vy
    const cy = uz * vx - ux * vz
    const cz = ux * vy - uy * vx
    const third = Math.sqrt(cx * cx + cy * cy + cz * cz) / 6
    area[a] += third
    area[b] += third
    area[c] += third
  }

  // Merge split vertices (UV/normal seams) into one candidate at that position.
  const slot = new Map()
  const ids = []
  const xs = []
  const ys = []
  const zs = []
  const areas = []
  for (let i = 0; i < n; i += 1) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    const key = `${Math.round(x * QUANTIZE)},${Math.round(y * QUANTIZE)},${Math.round(z * QUANTIZE)}`
    const at = slot.get(key)
    if (at !== undefined) {
      areas[at] += area[i]
      continue
    }
    slot.set(key, ids.length)
    ids.push(i)
    xs.push(x)
    ys.push(y)
    zs.push(z)
    areas.push(area[i])
  }

  const m = ids.length
  let minUp = Infinity
  let maxUp = -Infinity
  let areaSum = 0
  for (let k = 0; k < m; k += 1) {
    const up = zs[k] * signs[2]
    if (up < minUp) minUp = up
    if (up > maxUp) maxUp = up
    areaSum += areas[k]
  }
  const span = maxUp - minUp || 1
  const meanArea = areaSum / m || 1

  // Squared weight multiplies squared distance, so the score scales like weight x distance.
  const weight = new Float64Array(m)
  let seed = 0
  let seedScore = -Infinity
  for (let k = 0; k < m; k += 1) {
    const h = (zs[k] * signs[2] - minUp) / span
    const body = FEET_WEIGHT + (1 - FEET_WEIGHT) * smoothstep(FEET_TOP, BODY_START, h)
    const fill = Math.max(MIN_AREA_WEIGHT, Math.min(1, Math.sqrt(areas[k] / meanArea)))
    const w = body * fill
    weight[k] = w * w
    // Start at the torso: weighted, and closest to mid-height on the centre line.
    const score = w - Math.abs(h - 0.5) - Math.abs(xs[k]) / span
    if (score > seedScore) {
      seedScore = score
      seed = k
    }
  }

  const total = Math.min(count, m)
  const picked = new Array(total)
  const minDist = new Float64Array(m).fill(Infinity)
  let current = seed
  for (let p = 0; p < total; p += 1) {
    picked[p] = ids[current]
    minDist[current] = -1
    const x = xs[current]
    const y = ys[current]
    const z = zs[current]
    let best = -1
    let bestScore = -1
    for (let k = 0; k < m; k += 1) {
      if (minDist[k] < 0) continue
      const dx = xs[k] - x
      const dy = ys[k] - y
      const dz = zs[k] - z
      const d = dx * dx + dy * dy + dz * dz
      if (d < minDist[k]) minDist[k] = d
      const score = minDist[k] * weight[k]
      if (score > bestScore) {
        bestScore = score
        best = k
      }
    }
    current = best
  }
  return picked
}

export { pickBodyVertices }
