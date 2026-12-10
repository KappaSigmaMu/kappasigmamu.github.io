// @ts-nocheck
import { Triangle, Vector3 } from 'three'

// Blur radius (sigma) of the pulls per round: coarse rounds move whole parts (head, wings, feet),
// fine ones match the shape. Each blur is BLUR_PASSES [1 2 1] passes per axis on a voxel grid
// whose cell gives that sigma.
const ROUNDS = [0.09, 0.06, 0.04, 0.03]
const DENSE_SIGMA = 0.015
const BLUR_PASSES = 3
// The rounds run on every CONTROL_STRIDE-th vertex; the field they find is smooth.
const CONTROL_STRIDE = 3
const LOOKUP_CELL = 0.04
const HASH_OFFSET = 512

const hashKey = (x, y, z) => ((x + HASH_OFFSET) * 1024 + (y + HASH_OFFSET)) * 1024 + (z + HASH_OFFSET)

// Visits the cells of an expanding cube around (cx, cy, cz) shell by shell until `done(r)` holds
// before shell r; every cell not yet visited then lies at least (r - 1) cells away.
function searchShells(grid, cx, cy, cz, visit, done) {
  for (let r = 0; r < 24 && !done(r); r += 1) {
    for (let dx = -r; dx <= r; dx += 1) {
      for (let dy = -r; dy <= r; dy += 1) {
        for (let dz = -r; dz <= r; dz += 1) {
          if (Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz)) !== r) continue
          const list = grid.get(hashKey(cx + dx, cy + dy, cz + dz))
          if (list) for (const item of list) visit(item)
        }
      }
    }
  }
}

// Index of the point of `xyz` (flat x, y, z) nearest to a query point.
function pointLookup(xyz, cell) {
  const grid = new Map()
  for (let i = 0; i < xyz.length / 3; i += 1) {
    const k = hashKey(Math.floor(xyz[i * 3] / cell), Math.floor(xyz[i * 3 + 1] / cell), Math.floor(xyz[i * 3 + 2] / cell))
    if (!grid.has(k)) grid.set(k, [])
    grid.get(k).push(i)
  }
  return (x, y, z) => {
    let best = Infinity
    let nearest = -1
    searchShells(grid, Math.floor(x / cell), Math.floor(y / cell), Math.floor(z / cell), (i) => {
      const d = (xyz[i * 3] - x) ** 2 + (xyz[i * 3 + 1] - y) ** 2 + (xyz[i * 3 + 2] - z) ** 2
      if (d < best) {
        best = d
        nearest = i
      }
    }, (r) => best <= (Math.max(r - 1, 0) * cell) ** 2)
    return nearest
  }
}

/**
 * Normalized convolution: `pulls` (flat xyz) splatted at `from` with their `weights` on a voxel
 * grid, pulls and weights blurred to the given sigma, read back as pull / weight at `to`.
 */
function blurField(from, pulls, weights, to, sigma) {
  const cell = sigma * Math.sqrt(2 / BLUR_PASSES)
  const min = [Infinity, Infinity, Infinity]
  const max = [-Infinity, -Infinity, -Infinity]
  for (const xyz of [from, to]) {
    for (let k = 0; k < xyz.length; k += 1) {
      min[k % 3] = Math.min(min[k % 3], xyz[k])
      max[k % 3] = Math.max(max[k % 3], xyz[k])
    }
  }
  const pad = BLUR_PASSES + 2
  const dims = [0, 1, 2].map((a) => Math.ceil((max[a] - min[a]) / cell) + 1 + pad * 2)
  const origin = [0, 1, 2].map((a) => min[a] - pad * cell)
  const [nx, ny, nz] = dims
  let field = new Float32Array(nx * ny * nz * 4)
  let scratch = new Float32Array(field.length)

  // Trilinear splat and gather share the corner weights.
  const corners = (xyz, i, visit) => {
    const fx = (xyz[i * 3] - origin[0]) / cell
    const fy = (xyz[i * 3 + 1] - origin[1]) / cell
    const fz = (xyz[i * 3 + 2] - origin[2]) / cell
    const x0 = Math.floor(fx)
    const y0 = Math.floor(fy)
    const z0 = Math.floor(fz)
    for (let c = 0; c < 8; c += 1) {
      const dx = c & 1
      const dy = (c >> 1) & 1
      const dz = (c >> 2) & 1
      const w = (dx ? fx - x0 : 1 - fx + x0) * (dy ? fy - y0 : 1 - fy + y0) * (dz ? fz - z0 : 1 - fz + z0)
      visit((((z0 + dz) * ny + (y0 + dy)) * nx + (x0 + dx)) * 4, w)
    }
  }
  for (let i = 0; i < from.length / 3; i += 1) {
    const weight = weights[i]
    if (weight === 0) continue
    corners(from, i, (at, w) => {
      field[at] += pulls[i * 3] * weight * w
      field[at + 1] += pulls[i * 3 + 1] * weight * w
      field[at + 2] += pulls[i * 3 + 2] * weight * w
      field[at + 3] += weight * w
    })
  }

  const strides = [4, nx * 4, nx * ny * 4]
  for (let pass = 0; pass < BLUR_PASSES; pass += 1) {
    for (let a = 0; a < 3; a += 1) {
      const stride = strides[a]
      scratch.set(field)
      for (let z = 1; z < nz - 1; z += 1) {
        for (let y = 1; y < ny - 1; y += 1) {
          for (let x = 1; x < nx - 1; x += 1) {
            const at = ((z * ny + y) * nx + x) * 4
            for (let k = 0; k < 4; k += 1) {
              scratch[at + k] = (field[at + k - stride] + 2 * field[at + k] + field[at + k + stride]) * 0.25
            }
          }
        }
      }
      ;[field, scratch] = [scratch, field]
    }
  }

  const out = new Float32Array(to.length)
  for (let i = 0; i < to.length / 3; i += 1) {
    let x = 0
    let y = 0
    let z = 0
    let weight = 0
    corners(to, i, (at, w) => {
      x += field[at] * w
      y += field[at + 1] * w
      z += field[at + 2] * w
      weight += field[at + 3] * w
    })
    if (weight > 1e-6) {
      out[i * 3] = x / weight
      out[i * 3 + 1] = y / weight
      out[i * 3 + 2] = z / weight
    }
  }
  return out
}

// Corners and centroids of a triangle soup, flat xyz; shared corners once.
function surfaceSamples(triangles) {
  const seen = new Set()
  const samples = []
  for (const { a, b, c } of triangles) {
    for (const p of [a, b, c]) {
      const key = `${p.x},${p.y},${p.z}`
      if (seen.has(key)) continue
      seen.add(key)
      samples.push(p.x, p.y, p.z)
    }
    samples.push((a.x + b.x + c.x) / 3, (a.y + b.y + c.y) / 3, (a.z + b.z + c.z) / 3)
  }
  return Float32Array.from(samples)
}

/**
 * World offsets that morph `source` (the vertices of one mesh, world space, flat xyz) onto the
 * triangle surface `triangles` (world space) of another mesh with its own shape and pose.
 * Non-rigid ICP on a subset of the vertices: each round every vertex pulls toward the nearest
 * surface sample and every sample pulls its nearest vertex, so the two cover each other; the
 * pulls are blurred into a smooth field over shrinking radii. The subset's total displacement is
 * then spread over all vertices.
 */
export function fitOffsets(source, triangles) {
  const count = source.length / 3
  const controlCount = Math.ceil(count / CONTROL_STRIDE)
  const rest = new Float32Array(controlCount * 3)
  for (let c = 0; c < controlCount; c += 1) {
    for (let a = 0; a < 3; a += 1) rest[c * 3 + a] = source[c * CONTROL_STRIDE * 3 + a]
  }
  const points = rest.slice()

  const samples = surfaceSamples(triangles)
  const nearestSample = pointLookup(samples, LOOKUP_CELL)
  const pulls = new Float32Array(controlCount * 3)
  const weights = new Float32Array(controlCount)
  for (const sigma of ROUNDS) {
    for (let i = 0; i < controlCount; i += 1) {
      const s = nearestSample(points[i * 3], points[i * 3 + 1], points[i * 3 + 2])
      for (let a = 0; a < 3; a += 1) pulls[i * 3 + a] = samples[s * 3 + a] - points[i * 3 + a]
      weights[i] = 1
    }
    const nearestPoint = pointLookup(points, LOOKUP_CELL)
    for (let s = 0; s < samples.length / 3; s += 1) {
      const i = nearestPoint(samples[s * 3], samples[s * 3 + 1], samples[s * 3 + 2])
      const w = weights[i]
      for (let a = 0; a < 3; a += 1) {
        pulls[i * 3 + a] = (pulls[i * 3 + a] * w + samples[s * 3 + a] - points[i * 3 + a]) / (w + 1)
      }
      weights[i] = w + 1
    }
    const field = blurField(points, pulls, weights, points, sigma)
    for (let k = 0; k < points.length; k += 1) points[k] += field[k]
  }

  const moved = new Float32Array(points.length)
  for (let k = 0; k < points.length; k += 1) moved[k] = points[k] - rest[k]
  return blurField(rest, moved, new Float32Array(controlCount).fill(1), source, DENSE_SIGMA)
}

export function trianglesOf(geometry, matrix) {
  const position = geometry.attributes.position
  const index = geometry.index
  const count = index ? index.count : position.count
  const corner = (i) => new Vector3().fromBufferAttribute(position, index ? index.getX(i) : i).applyMatrix4(matrix)
  const triangles = []
  for (let i = 0; i + 2 < count; i += 3) triangles.push(new Triangle(corner(i), corner(i + 1), corner(i + 2)))
  return triangles
}
