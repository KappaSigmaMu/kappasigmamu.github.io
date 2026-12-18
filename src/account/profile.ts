import type { SocietyAccountLevel } from '@/chain/society/queries'
import { isSameAddress } from '@/chain/ss58'
import BidderCanary from '@/static/canary-bidder.webp'
import CandidateCanary from '@/static/canary-candidate.webp'
import CyborgCanary from '@/static/canary-cyborg.webp'
import DefenderCanary from '@/static/canary-defender.webp'
import HumanCanary from '@/static/canary-human.webp'
import RankedCanary from '@/static/canary-ranked.webp'

export type ProfileLevel = SocietyAccountLevel | 'ranked' | 'defender'
export type ProfileAction = 'bid' | 'unbid' | 'proof' | 'claim' | 'vouch' | 'vote' | 'defenderVote' | 'payouts'

export const PROFILE_LEVELS: ProfileLevel[] = ['human', 'bidder', 'candidate', 'cyborg', 'ranked']

export const journeyStep = (level: ProfileLevel) =>
  PROFILE_LEVELS.indexOf(level === 'defender' ? 'cyborg' : level) + 1

const memberActions: ProfileAction[] = ['vote', 'defenderVote', 'vouch', 'payouts']

export const PROFILE_STAGES: Record<ProfileLevel, {
  name: string
  canary: string
  description: string
  actions: ProfileAction[]
}> = {
  human: {
    name: 'Human',
    canary: HumanCanary,
    description: 'Your journey starts here. Submit a bid to join the Kusama Society.',
    actions: ['bid']
  },
  bidder: {
    name: 'Bidder',
    canary: BidderCanary,
    description: 'Your bid is waiting to be accepted. Once selected, you become a Candidate.',
    actions: ['unbid']
  },
  candidate: {
    name: 'Candidate',
    canary: CandidateCanary,
    description: 'Provide Proof of Ink for members to review. If approved, claim membership after the voting period.',
    actions: ['proof', 'claim']
  },
  cyborg: {
    name: 'Cyborg',
    canary: CyborgCanary,
    description: 'Welcome to the Kusama Society. Vote on candidates, vouch for new members and join the collective.',
    actions: memberActions
  },
  ranked: {
    name: 'Ranked',
    canary: RankedCanary,
    description: 'You’re a ranked member of the Society. Vote on candidates, vouch for bidders and review challenges.',
    actions: memberActions
  },
  defender: {
    name: 'Defender',
    canary: DefenderCanary,
    description: 'Your membership is being challenged. Show members that your Proof of Ink still exists.',
    actions: ['proof', 'vote', 'vouch', 'payouts']
  }
}

export function getProfileLevel(
  address: string | undefined,
  level: SocietyAccountLevel,
  defender?: string,
  rank = 0
): ProfileLevel {
  if (!address) return 'human'
  if (level !== 'cyborg') return level
  if (isSameAddress(address, defender)) return 'defender'
  return rank > 0 ? 'ranked' : 'cyborg'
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
