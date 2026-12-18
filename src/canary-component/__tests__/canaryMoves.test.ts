import { nextStep, settleMove } from '../canaryMoves'

it('walks the state diagram toward the chosen move', () => {
  expect(nextStep('idle', 'none')).toBeNull()
  expect(nextStep('walk', 'none')).toBe('idle')
  expect(nextStep('idle', 'bank_left')).toBe('takeoff')
  expect(nextStep('glide', 'bank_right')).toBeNull()
  expect(nextStep('glide', 'bound')).toBe('flap')
  expect(nextStep('flap', 'bound')).toBe('bound')
  expect(nextStep('bound', 'walk')).toBe('land')
  // One-shots finish before the next request.
  expect(nextStep('hop', 'walk')).toBeNull()
  expect(nextStep('takeoff', 'glide')).toBeNull()
  expect(nextStep('land', 'flap')).toBeNull()
  // Hop repeats: once it lands back in idle, the next hop starts.
  expect(nextStep('idle', 'hop')).toBe('hop')
})

it('hands a finished one-shot over to the state it ends in', () => {
  expect(settleMove('hop', 'idle')).toBe('hop')
  expect(settleMove('takeoff', 'flap')).toBe('flap')
  expect(settleMove('land', 'idle')).toBe('idle')
  expect(settleMove('glide', 'flap')).toBe('glide')
})
