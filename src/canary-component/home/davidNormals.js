import { useLayoutEffect, useState } from 'react'
import { BufferAttribute } from 'three'

// Match computeVertexNormals: one Float32 write per distinct corner, in
// index order, then multiply by the reciprocal length (including signed zero).
function* normals(p, index) {
  const n = new Float32Array(p.length)
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i] * 3
    const b = index[i + 1] * 3
    const c = index[i + 2] * 3
    const cx = p[c] - p[b]
    const cy = p[c + 1] - p[b + 1]
    const cz = p[c + 2] - p[b + 2]
    const ax = p[a] - p[b]
    const ay = p[a + 1] - p[b + 1]
    const az = p[a + 2] - p[b + 2]
    const x = cy * az - cz * ay
    const y = cz * ax - cx * az
    const z = cx * ay - cy * ax
    n[a] += x
    n[a + 1] += y
    n[a + 2] += z
    if (b !== a) {
      n[b] += x
      n[b + 1] += y
      n[b + 2] += z
    }
    if (c !== a && c !== b) {
      n[c] += x
      n[c + 1] += y
      n[c + 2] += z
    }
    if ((i + 3) % 1536 === 0) yield
  }
  for (let i = 0; i < n.length; i += 3) {
    const x = n[i]
    const y = n[i + 1]
    const z = n[i + 2]
    const inverse = 1 / (Math.sqrt(x * x + y * y + z * z) || 1)
    n[i] = x * inverse
    n[i + 1] = y * inverse
    n[i + 2] = z * inverse
    if ((i + 3) % 1536 === 0) yield
  }
  return new BufferAttribute(n, 3)
}

const pending = new WeakMap()

function prepare(geometry, position, index) {
  const pv = position.version
  const iv = index.version
  const current = () => geometry.attributes.position === position && position.version === pv &&
    geometry.index === index && index.version === iv && !geometry.attributes.normal
  const work = normals(position.array, index.array)
  let channel
  let resolve
  const promise = new Promise((done) => { resolve = done })
  const job = { current, promise, owners: new Set(), finish }
  pending.set(geometry, job)

  function finish() {
    if (pending.get(geometry) !== job) return
    pending.delete(geometry)
    if (channel) {
      channel.port1.onmessage = null
      channel.port1.onmessageerror = null
      channel.port1.close()
      channel.port2.close()
    }
    for (const owner of job.owners) owner.jobs.delete(job)
    work.return()
    resolve()
  }

  function fallback() {
    if (pending.get(geometry) !== job) return
    finish()
    if (current()) geometry.computeVertexNormals()
  }

  function step() {
    if (pending.get(geometry) !== job) return
    if (!current()) return finish()
    try {
      const deadline = performance.now() + 1.25
      do {
        const result = work.next()
        if (result.done) {
          geometry.setAttribute('normal', result.value)
          return finish()
        }
      } while (performance.now() < deadline && !navigator.scheduling?.isInputPending?.())
      channel.port2.postMessage(0)
    } catch {
      fallback()
    }
  }

  try {
    channel = new MessageChannel()
    channel.port1.onmessage = step
    channel.port1.onmessageerror = fallback
    channel.port2.postMessage(0)
  } catch {
    fallback()
    return null
  }
  return job
}

// Home holds the lease: David's effects cannot run while it suspends. Defer
// final release one microtask so StrictMode's immediate remount keeps the job.
// Reduced motion snaps to David without waiting for it, so it keeps the
// blocking calculation: the statue then commits with the decoded model.
export function useDavidNormals(reducedMotion) {
  const [owner] = useState(() => ({ jobs: new Set(), mounted: false }))
  owner.blocking = reducedMotion
  useLayoutEffect(() => {
    owner.mounted = true
    return () => {
      owner.mounted = false
      queueMicrotask(() => {
        if (owner.mounted) return
        for (const job of owner.jobs) {
          job.owners.delete(owner)
          if (!job.owners.size) job.finish()
        }
        owner.jobs.clear()
      })
    }
  }, [owner])
  return owner
}

export function requireDavidNormals(owner, david, leaf) {
  if (owner.blocking || typeof MessageChannel === 'undefined') return
  const waits = []
  function visit(mesh) {
    if (!mesh.isMesh) return
    const geometry = mesh.geometry
    const { position, normal } = geometry.attributes
    const { index } = geometry
    if (normal || !position?.isBufferAttribute || position.itemSize !== 3 || position.normalized ||
      !(position.array instanceof Float32Array) || !index?.isBufferAttribute || index.itemSize !== 1 ||
      index.normalized || index.count % 3 !== 0 ||
      !(index.array instanceof Uint32Array || index.array instanceof Uint16Array)) return
    let job = pending.get(geometry)
    if (!job?.current()) {
      job?.finish()
      job = prepare(geometry, position, index)
    }
    if (!job) return
    job.owners.add(owner)
    owner.jobs.add(job)
    waits.push(job.promise)
  }
  david.traverse(visit)
  leaf.traverse(visit)
  if (waits.length) throw Promise.all(waits)
}
