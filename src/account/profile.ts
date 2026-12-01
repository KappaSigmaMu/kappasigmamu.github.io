import type { SocietyAccountLevel } from '@/chain/society/queries'
import { isSameAddress } from '@/chain/ss58'
import CanaryLevel1 from '@/static/canary-level-1.svg'

export type ProfileLevel = SocietyAccountLevel | 'defender'
export type ProfileAction = 'bid' | 'unbid' | 'proof' | 'claim' | 'vouch' | 'vote' | 'defenderVote' | 'payouts'

export const PROFILE_LEVELS: ProfileLevel[] = ['human', 'bidder', 'candidate', 'cyborg', 'defender']

export const PROFILE_STAGES: Record<ProfileLevel, {
  name: string
  canary: string
  description: string
  actions: ProfileAction[]
}> = {
  human: {
    name: 'Human',
    canary: CanaryLevel1,
    description: 'Your journey starts here. Submit a bid to join the Kusama Society.',
    actions: ['bid']
  },
  bidder: {
    name: 'Bidder',
    canary: CanaryLevel1,
    description: 'Your bid is waiting to be accepted. Once selected, you become a Candidate.',
    actions: ['unbid']
  },
  candidate: {
    name: 'Candidate',
    canary: CanaryLevel1,
    description: 'Provide Proof of Ink for members to review. If approved, claim membership after the voting period.',
    actions: ['proof', 'claim']
  },
  cyborg: {
    name: 'Cyborg',
    canary: CanaryLevel1,
    description: 'Welcome to the Kusama Society. Vote on candidates, vouch for new members and join the collective.',
    actions: ['vote', 'defenderVote', 'vouch', 'payouts']
  },
  defender: {
    name: 'Defender',
    canary: CanaryLevel1,
    description: 'Your membership is being challenged. Show members that your Proof of Ink still exists.',
    actions: ['proof', 'vote', 'vouch', 'payouts']
  }
}

export function getProfileLevel(
  address: string | undefined,
  level: SocietyAccountLevel,
  defender?: string
): ProfileLevel {
  if (!address) return 'human'
  return level === 'cyborg' && isSameAddress(address, defender) ? 'defender' : level
}

export type ProfileActionState = {
  level: ProfileLevel
  connected: boolean
  ready: boolean
  canSign: boolean
  isClaimPeriod: boolean
  isVotingPeriod: boolean
  hasDepositBid: boolean
  hasDefender: boolean
}

export function canUseProfileAction(
  action: ProfileAction,
  viewedLevel: ProfileLevel,
  state: ProfileActionState
): boolean {
  if (!state.connected || !state.ready || viewedLevel !== state.level) return false
  if (!PROFILE_STAGES[state.level].actions.includes(action)) return false
  if (action === 'claim') return state.canSign && state.isClaimPeriod
  if (action === 'unbid') return state.canSign && state.hasDepositBid
  if (action === 'vote') return state.isVotingPeriod
  if (action === 'defenderVote') return state.hasDefender
  return true
}
