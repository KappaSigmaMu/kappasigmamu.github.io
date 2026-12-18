import {
  canUseProfileAction, getProfileLevel, PROFILE_LEVELS,
  type ProfileAction, type ProfileActionState, type ProfileLevel
} from '../profile'
import { normalizeAddress } from '@/chain/ss58'

const ALICE = '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY'
const BOB = '5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty'
const actions: ProfileAction[] = ['bid', 'unbid', 'proof', 'claim', 'vouch', 'vote', 'defenderVote', 'payouts']
const state = (level: ProfileLevel): ProfileActionState => ({
  level, connected: true, ready: true, canSign: true, isClaimPeriod: true,
  isVotingPeriod: true, hasDepositBid: true, hasDefender: true
})

it.each(['human', 'bidder', 'candidate', 'cyborg'] as const)('maps %s accounts to their journey stage', (level) => {
  expect(getProfileLevel(ALICE, level, BOB)).toBe(level)
})

it('maps only the defending member to Defender, including another SS58 prefix', () => {
  expect(getProfileLevel(ALICE, 'cyborg', normalizeAddress(ALICE, 2))).toBe('defender')
  expect(getProfileLevel(ALICE, 'candidate', ALICE)).toBe('candidate')
  expect(getProfileLevel(undefined, 'cyborg', ALICE)).toBe('human')
})

it('keeps ranked membership independent of temporary challenges', () => {
  expect(getProfileLevel(ALICE, 'cyborg', BOB, 0)).toBe('cyborg')
  expect(getProfileLevel(ALICE, 'cyborg', BOB, 1)).toBe('ranked')
  expect(getProfileLevel(ALICE, 'cyborg', normalizeAddress(ALICE, 2), 1)).toBe('defender')
  expect(getProfileLevel(ALICE, 'cyborg', undefined, 2)).toBe('ranked')
  expect(getProfileLevel(ALICE, 'candidate', BOB, 1)).toBe('candidate')
})

it.each<[ProfileLevel, ProfileAction[]]>([
  ['human', ['bid']],
  ['bidder', ['unbid']],
  ['candidate', ['proof', 'claim']],
  ['cyborg', ['vote', 'defenderVote', 'vouch', 'payouts']],
  ['ranked', ['vote', 'defenderVote', 'vouch', 'payouts']],
  ['defender', ['proof', 'vote', 'vouch', 'payouts']]
])('enables only actions belonging to the current %s stage', (level, allowed) => {
  for (const action of actions) {
    expect(canUseProfileAction(action, level, state(level))).toBe(allowed.includes(action))
  }
  for (const preview of [...PROFILE_LEVELS, 'defender' as const].filter((stage) => stage !== level)) {
    for (const action of actions) {
      expect(canUseProfileAction(action, preview, state(level))).toBe(false)
    }
  }
})

it.each([...PROFILE_LEVELS, 'defender' as const])('disables %s actions without an account or chain data', (level) => {
  for (const action of actions) {
    expect(canUseProfileAction(action, level, { ...state(level), connected: false })).toBe(false)
    expect(canUseProfileAction(action, level, { ...state(level), ready: false })).toBe(false)
  }
})

it('requires a signer and claim period to claim membership', () => {
  expect(canUseProfileAction('claim', 'candidate', { ...state('candidate'), canSign: false })).toBe(false)
  expect(canUseProfileAction('claim', 'candidate', { ...state('candidate'), isClaimPeriod: false })).toBe(false)
  expect(canUseProfileAction('claim', 'candidate', state('candidate'))).toBe(true)
})

it('does not let a vouched bidder remove their voucher’s bid', () => {
  expect(canUseProfileAction('unbid', 'bidder', { ...state('bidder'), hasDepositBid: false })).toBe(false)
  expect(canUseProfileAction('unbid', 'bidder', { ...state('bidder'), canSign: false })).toBe(false)
  expect(canUseProfileAction('unbid', 'bidder', state('bidder'))).toBe(true)
})

it('gates member votes by period and the existence of a defender', () => {
  expect(canUseProfileAction('vote', 'cyborg', { ...state('cyborg'), isVotingPeriod: false })).toBe(false)
  expect(canUseProfileAction('defenderVote', 'cyborg', { ...state('cyborg'), hasDefender: false })).toBe(false)
  expect(canUseProfileAction('proof', 'defender', state('defender'))).toBe(true)
})
