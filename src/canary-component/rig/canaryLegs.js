import { Quaternion, Vector3 } from 'three'

const DEG = Math.PI / 180
const clamp = (value, lo, hi) => Math.min(hi, Math.max(lo, value))
// In flight the legs keep the clips' own tuck (tarsi folded along the belly, curled toes just below
// the feathered thigh), let down: knee and shank open by FOOT_DROP degrees with the foot keeping
// its line, and the toes tip TOE_DROP degrees down. Both ends of the range have been tried and
// rejected: folding 16 and 17 degrees further at knee and shank hides the feet; carrying the toes
// 140 degrees down with open claws makes them dangle. The clips' tuck alone, and 2 and 8 degrees
// of letting down, still read as too retracted. On top of that, a slow sway keeps the legs alive
// without reading as kicking: knee pitch and hip splay in degrees at unrelated rates, the legs out
// of phase, the foot trailing part of the knee's swing.
const FOOT_DROP = 5
const TOE_DROP = 18
const SWAY_PITCH = 3.5
const SWAY_PITCH_HZ = 0.55
const SWAY_SPLAY = 1.2
const SWAY_SPLAY_HZ = 0.31
const SWAY_FOOT_LAG = 0.5

const damp = (state, target, dt, frequency) => {
  const offset = state.value - target
  const change = state.velocity + frequency * offset
  const decay = Math.exp(-frequency * dt)
  state.value = target + (offset + change * dt) * decay
  state.velocity = (state.velocity - frequency * change * dt) * decay
  if (Math.abs(state.value - target) < 1e-5 && Math.abs(state.velocity) < 1e-4) {
    state.value = target
    state.velocity = 0
  }
}

export function createLegMotion(rig) {
  const rotation = new Quaternion()
  const inverse = new Quaternion()
  const delta = new Quaternion()
  const axis = new Vector3()
  const left = new Vector3()
  const hip = new Vector3()
  const rate = { value: 0, velocity: 0 }
  const flight = { value: 0, velocity: 0 }
  let sway = 0
  const bones = []
  let wasAirborne = false
  let launchAge = 1

  rig.updateWorldMatrix(true, true)
  rig.getWorldQuaternion(rotation)
  left.set(1, 0, 0).applyQuaternion(rotation)
  const legs = ['left', 'right'].map((name) => {
    const thigh = rig.getObjectByName(`leg_${name}_top0`)
    const knee = rig.getObjectByName(`leg_${name}_top1`)
    const shank = rig.getObjectByName(`leg_${name}_bot0`)
    const foot = rig.getObjectByName(`leg_${name}_foot`)
    const contact = rig.getObjectByName(`leg_${name}_foot_end`)
    const position = contact.getWorldPosition(new Vector3())
    const lateral = position.dot(left)
    rig.worldToLocal(position)
    rig.worldToLocal(thigh.getWorldPosition(hip))
    bones.push(thigh, knee, shank, foot)
    return {
      thigh, knee, shank, foot, contact, position, lateral, length: hip.distanceTo(position), side: 0,
      opening: { value: 0, velocity: 0 }, toes: []
    }
  })
  // Hips share a pivot in this rig, so determine sides from the feet, not hip positions or labels.
  legs[0].side = legs[0].lateral > legs[1].lateral ? 1 : -1
  legs[1].side = -legs[0].side

  rig.traverse((bone) => {
    const match = /^toe_(left|right)_(1|[234]_[01])$/.exec(bone.name)
    if (!match) return
    const lateral = bone.getWorldPosition(hip).dot(left)
    const leg = Math.abs(lateral - legs[0].lateral) < Math.abs(lateral - legs[1].lateral)
      ? legs[0] : legs[1]
    bone.getWorldQuaternion(delta)
    const fanDirection = Math.sign(axis.set(0, 0, 1).applyQuaternion(delta).dot(left))
    const digit = match[2]
    const uncurl = digit === '1' ? 14 : digit.endsWith('_1') ? 21 : 16
    leg.toes.push({ bone, digit, lateral, fanDirection, fan: 0, uncurl })
    bones.push(bone)
  })
  for (const leg of legs) {
    const middle = leg.toes.find((toe) => toe.digit === '3_0').lateral
    for (const toe of leg.toes) {
      // Mirrored names and joint axes need not agree with the anatomical side.
      if (toe.digit.endsWith('_0')) {
        toe.fan = Math.sign(toe.lateral - middle) * toe.fanDirection * 16
      } else if (toe.digit === '1') {
        toe.fan = leg.side * toe.fanDirection * 8
      }
    }
  }

  const rotate = (bone, pitch, splay) => {
    const angle = Math.hypot(pitch, splay)
    if (angle === 0) return
    bone.getWorldQuaternion(inverse).invert()
    axis.set(pitch, 0, splay).multiplyScalar(1 / angle)
      .applyQuaternion(rotation).applyQuaternion(inverse)
    delta.setFromAxisAngle(axis, angle)
    bone.quaternion.multiply(delta)
  }

  // Register bones with setPostUpdate: it restores the cached clip pose before every evaluation,
  // even when a track is constant or absent. Compose onto that pose, never onto our previous offset.
  // `pace` is the scene's clock rate (slow motion, freeze), so the sway keeps time with the bird.
  const apply = (dt, turn, airborne, pace) => {
    // At 20 rad/s the critically damped response reaches 90% in about 0.2 seconds.
    damp(rate, clamp(turn / 1.5, -1, 1), dt, 20)
    damp(flight, airborne ? 1 : 0, dt, 20)
    if (airborne) sway += dt * pace * 2 * Math.PI
    if (airborne && !wasAirborne) launchAge = 0
    wasAirborne = airborne
    launchAge = Math.min(1, launchAge + dt)
    const launch = airborne && launchAge < 0.45 ? Math.sin(Math.PI * launchAge / 0.45) : 0
    if (!airborne && rate.value === 0 && flight.value === 0) {
      for (const leg of legs) damp(leg.opening, 0, dt, 18)
      return
    }

    rig.getWorldQuaternion(rotation)
    let floor = 0
    if (!airborne) {
      for (const leg of legs) {
        rig.worldToLocal(leg.contact.getWorldPosition(leg.position))
      }
      floor = Math.min(legs[0].position.y, legs[1].position.y)
    }

    for (const leg of legs) {
      const outside = Math.max(0, -leg.side * rate.value)
      const inside = Math.max(0, leg.side * rate.value)
      damp(leg.opening, airborne ? launch * 0.8 : 0, dt, 18)
      if (!airborne) {
        // Leave the supporting chain untouched; only the lifted thigh gets a tiny correction.
        const lift = clamp((leg.position.y - floor - leg.length * 0.03) / (leg.length * 0.12), 0, 1)
        const weight = lift * lift * (3 - 2 * lift) * 0.3
        rotate(leg.thigh, (outside * 2 - inside) * DEG * weight,
          leg.side * (outside * 4 - inside * 2) * DEG * weight)
      } else {
        // Only the takeoff's launch reaches the legs out; the rest of the flight keeps the tuck.
        const reach = launch * 0.3 * flight.value * DEG
        rotate(leg.thigh, -30 * reach, leg.side * 8 * reach)
        rotate(leg.knee, -28 * reach, leg.side * 3 * reach)
        rotate(leg.foot, -8 * reach, leg.side * 2 * reach)
        const carried = (1 - launch) * flight.value
        const drop = carried * FOOT_DROP * DEG
        const toes = carried * TOE_DROP * DEG
        const phase = leg.side * 0.45
        const swing = carried * SWAY_PITCH * Math.sin(SWAY_PITCH_HZ * sway + phase) * DEG
        rotate(leg.thigh, 0, leg.side * carried * SWAY_SPLAY * Math.sin(SWAY_SPLAY_HZ * sway + phase * 3) * DEG)
        rotate(leg.knee, swing - drop, 0)
        rotate(leg.shank, -0.4 * swing - drop, 0)
        // The foot undoes the knee and shank's net turn, all but its trailing share.
        rotate(leg.foot, -(0.6 - SWAY_FOOT_LAG) * swing + 2 * drop - toes, 0)
      }
      const opening = leg.opening.value * flight.value * DEG
      if (opening === 0) continue
      for (const toe of leg.toes) {
        // Toe-local Z is the curl hinge; local Y fans the digits in the foot plane.
        axis.set(0, 0, 1)
        delta.setFromAxisAngle(axis, -toe.uncurl * opening)
        toe.bone.quaternion.multiply(delta)
        axis.set(0, 1, 0)
        delta.setFromAxisAngle(axis, toe.fan * opening)
        toe.bone.quaternion.multiply(delta)
      }
    }
  }

  return { bones, apply }
}
