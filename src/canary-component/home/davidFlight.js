// @ts-nocheck
import * as THREE from 'three'

// 3D -> David on one timeline, in seconds. Every pose is a pure function of t, so the director
// can play it forwards and rewind it from any point.
const FLIGHT = {
  rebase: 0.6, // wireframe gone: camera and bird move, unseen, to the far side of David's world
  takeoff: 0.62, // takeoff clip starts; its feet leave the ground 0.27 s in
  lift: 0.89,
  touch: 4.3, // feet on David's crown; the land clip starts 0.6 s earlier to meet it
  duration: 4.95
}

// David (2 units tall) first shows as a speck this fraction of the frame height.
const DAVID_HEIGHT = 2
const START_SPAN = 0.04

const UP = new THREE.Vector3(0, 1, 0)
const dirFrom = new THREE.Vector3()
const dirTo = new THREE.Vector3()
const swing = new THREE.Quaternion()
const partial = new THREE.Quaternion()
const lookMatrix = new THREE.Matrix4()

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

// Orientation a camera at `pos` gets from lookAt(target).
function lookQuaternion(pos, target, out) {
  lookMatrix.lookAt(pos, target, UP)
  return out.setFromRotationMatrix(lookMatrix)
}

/**
 * Camera and David's reveal at time t. Until `rebase` the camera holds the 3D view. From
 * `rebase` it looks at David from so far away that he is a speck, keeping the 3D view direction
 * so the jump is invisible, then dollies in and swings round to the David view.
 * `from` and `to` are { pos, target, fov }; `out` gets pos, target, fov and reveal (0..1).
 */
function flightCamera(t, from, to, out) {
  if (t < FLIGHT.rebase) {
    out.pos.copy(from.pos)
    out.target.copy(from.target)
    out.fov = from.fov
    out.reveal = 0
    return out
  }
  dirFrom.subVectors(from.pos, from.target).normalize()
  dirTo.subVectors(to.pos, to.target).normalize()
  const dolly = smoothstep(FLIGHT.lift, FLIGHT.touch + 0.3, t)
  const startDistance = DAVID_HEIGHT / (START_SPAN * 2 * Math.tan((from.fov * Math.PI) / 360))
  const distance = Math.exp(lerp(Math.log(startDistance), Math.log(to.pos.distanceTo(to.target)), dolly))
  swing.setFromUnitVectors(dirFrom, dirTo)
  partial.identity().slerp(swing, dolly)

  out.target.copy(to.target)
  out.pos.copy(dirFrom).applyQuaternion(partial).multiplyScalar(distance).add(to.target)
  out.fov = lerp(from.fov, to.fov, dolly)
  out.reveal = smoothstep(FLIGHT.rebase, FLIGHT.rebase + 0.35, t)
  return out
}

export { FLIGHT, flightCamera, lookQuaternion }
