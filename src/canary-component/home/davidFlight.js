// @ts-nocheck
import * as THREE from 'three'

// Canonical timeline runs from the water to the crown. A journey starting on
// David counts down that same clock, but has its own shot in elapsed seconds.
const FLIGHT = {
  lift: 0.89,
  touch: 4.3, // feet on David's crown; the land clip starts 0.6 s earlier to meet it
  duration: 4.95,
  returnLift: 0.96,
  returnTouch: 4.18
}

const offset = new THREE.Vector3()
const orbit = new THREE.Spherical()
const destination = new THREE.Spherical()

function clamp01(value) {
  return Math.max(0, Math.min(1, value))
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

function shortTurn(angle) {
  return Math.atan2(Math.sin(angle), Math.cos(angle))
}

// Round the far side of the footprint so the last leg runs along the resting
// beak direction (+Z). The camera follows this same world-space track.
function homeTrack(p, crown, out, tangent) {
  // The high powers of q spend most of the distance near u = 0. Lift
  // first, then feed in forward motion cubically while the shot opens up.
  const drive = clamp01((p - 0.04) / 0.96) ** 3
  const cruise = drive * (2 - drive)
  const u = lerp(cruise, smoothstep(0.04, 1, p), smoothstep(0.6, 0.85, p))
  const q = 1 - u
  const bend = 9
  out.x = crown.x * q ** 3
  out.z = crown.z * q ** 4 - bend * u * q
  // Tangent in u, even at the endpoints where the time derivative vanishes.
  if (tangent) tangent.set(-3 * crown.x * q ** 2, 0, -4 * crown.z * q ** 3 + bend * (2 * u - 1))
}

function flightCamera(t, from, to, out, returnFlight, crown, aspect) {
  const start = returnFlight ? to : from
  const end = returnFlight ? from : to
  orbit.setFromVector3(offset.subVectors(start.pos, start.target))
  destination.setFromVector3(offset.subVectors(end.pos, end.target))

  if (returnFlight) {
    const elapsed = FLIGHT.duration - t
    const frame = smoothstep(0, FLIGHT.returnLift, elapsed)
    const p = clamp01((elapsed - FLIGHT.returnLift) / (FLIGHT.returnTouch - FLIGHT.returnLift))
    const chase = smoothstep(0.06, 0.92, p)
    const sweep = Math.sin(Math.PI * chase)
    orbit.theta += shortTurn(destination.theta - orbit.theta) * chase - 0.38 * sweep
    // Rise above the crown before crossing the plinth, even when starting
    // on the far side of David and looking straight down the water course.
    orbit.phi = lerp(lerp(orbit.phi, 1.32, frame), destination.phi, chase) - 0.15 * sweep
    orbit.radius = lerp(lerp(orbit.radius, 2.25, frame), destination.radius, chase)
    // Open some of the frame before push-off rather than starting a
    // second, abrupt dolly just as the bird leaves the curls.
    const wide = 1 + 0.95 * smoothstep(0.46, 2.48, elapsed)
    const settle = smoothstep(FLIGHT.returnTouch, FLIGHT.duration, elapsed)
    orbit.radius /= lerp(1 / wide, 1, settle)
    out.target.copy(to.target).lerp(crown, frame)
    if (p > 0) homeTrack(p, crown, out.target)
    out.target.y = lerp(out.target.y, from.target.y, chase) + 0.42 * sweep
    out.target.x += from.target.x * chase
    out.target.z += from.target.z * chase
    out.fov = lerp(to.fov, from.fov, chase)
  } else {
    const p = clamp01((t - FLIGHT.lift) / (FLIGHT.touch - FLIGHT.lift))
    const launch = smoothstep(0, FLIGHT.lift, t)
    const bank = smoothstep(0, 0.42, p)
    const approach = smoothstep(0.42, 1, p)
    const settle = smoothstep(FLIGHT.lift + 0.66 * (FLIGHT.touch - FLIGHT.lift), FLIGHT.duration, t)
    // Turn broadside before closing on David. The fixed crown enters from
    // the left; only after the bird is overhead do we lower the framing.
    const broadside = 1.46
    orbit.theta += shortTurn(broadside - orbit.theta) * bank + (destination.theta - broadside) * approach
    orbit.phi = lerp(lerp(orbit.phi, 1.33, bank), destination.phi, approach)
    // Make room for the open wings even from a tight orbit. On narrow
    // screens widen the lens rather than backing into David at launch.
    const span = 5.8 / Math.min(1, Math.max(0.35, aspect))
    const wide = Math.min(10, span)
    const launchRadius = lerp(orbit.radius, Math.max(orbit.radius, wide), launch)
    orbit.radius = lerp(lerp(launchRadius, wide, bank), destination.radius, approach)
    out.fov = lerp(from.fov, to.fov, approach)
    if (span > wide) {
      const wideFov = Math.atan(Math.tan(from.fov * Math.PI / 360) * span / wide) * 360 / Math.PI
      out.fov += (wideFov - from.fov) * launch * (1 - approach)
    }
    out.target.lerpVectors(from.target, crown, smoothstep(0.1, 0.81, p))
    out.target.y = lerp(from.target.y, crown.y, smoothstep(0, 0.56, p))
    out.target.lerp(to.target, settle)
  }
  out.pos.setFromSpherical(orbit).add(out.target)
  return out
}

export { FLIGHT, flightCamera, homeTrack }
