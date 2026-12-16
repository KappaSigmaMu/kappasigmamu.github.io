import type { CanaryAnimation } from '@/canary-component'

/** States of the rig's CanaryAnimator (rig/canaryAnimator.js). */
export type CanaryState = 'idle' | 'walk' | 'hop' | 'takeoff' | 'flap' | 'glide' | 'bound' | 'land'

/** Moves offered while the bird stands, and while it flies. Still holds idle frame 0. */
export const GROUND_MOVES: readonly CanaryAnimation[] = ['none', 'idle', 'walk', 'hop', 'takeoff']
export const FLIGHT_MOVES: readonly CanaryAnimation[] = ['flap', 'glide', 'bound', 'bank_left', 'bank_right', 'land']

const GROUNDED: readonly CanaryState[] = ['idle', 'walk', 'hop']
const FLYING: readonly CanaryState[] = ['flap', 'glide', 'bound']

/** Where each one-shot leaves the bird when it ends on its own. Hop has none: it repeats until another move is picked. */
const ONE_SHOT_EXIT: Partial<Record<CanaryAnimation, CanaryState>> = { takeoff: 'flap', land: 'idle' }

export type CanaryPhase = 'ground' | 'takeoff' | 'flight' | 'landing'

export function canaryPhase(state: CanaryState): CanaryPhase {
  if (GROUNDED.includes(state)) return 'ground'
  if (FLYING.includes(state)) return 'flight'
  return state === 'takeoff' ? 'takeoff' : 'landing'
}

/** The animator state a move plays: Still is idle, the banks are glide with a roll. */
export function moveState(move: CanaryAnimation): CanaryState {
  if (move === 'none') return 'idle'
  if (move === 'bank_left' || move === 'bank_right') return 'glide'
  return move
}

/** Ground moves while the bird stands, flight moves while it flies, nothing mid takeoff or landing. */
export function canPick(move: CanaryAnimation, state: CanaryState): boolean {
  const phase = canaryPhase(state)
  if (phase === 'ground') return GROUND_MOVES.includes(move)
  if (phase === 'flight') return FLIGHT_MOVES.includes(move)
  return false
}

/**
 * The state to request next on the way from `state` to `move`, or null to wait. One-shots run
 * to their end, glide and bound pass through flap, and the bird takes off or lands to reach a
 * move on the other side.
 */
export function nextStep(state: CanaryState, move: CanaryAnimation): CanaryState | null {
  const target = moveState(move)
  if (state === target || state === 'hop' || state === 'takeoff' || state === 'land') return null
  const flying = FLYING.includes(state)
  if (flying !== (FLYING.includes(target) || target === 'land')) return flying ? 'land' : 'takeoff'
  if ((state === 'glide' && target === 'bound') || (state === 'bound' && target === 'glide')) return 'flap'
  return target
}

/** The move to show once the animator enters `state`: a one-shot that ran its course becomes its exit. */
export function settleMove(move: CanaryAnimation, state: CanaryState): CanaryAnimation {
  return ONE_SHOT_EXIT[move] === state ? state : move
}
