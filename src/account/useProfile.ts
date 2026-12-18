import type { WalletAccount } from '@talismn/connect-wallets'
import { useLocation } from 'react-router'
import { useAccount } from './AccountContext'
import { getProfileLevel, type ProfileActionState } from './profile'
import { ChainState, useAssetHub } from '@/chain/ChainProvider'
import { useSociety } from '@/chain/society/SocietyContext'
import { isSameAddress } from '@/chain/ss58'
import type { SocietyMemberRecord } from '@/chain/types'
import { isVotingPeriod } from '@/components/rotation-bar/helpers/periods'
import { useConsts } from '@/hooks/useConsts'
import { useRelayChainBlockNumber } from '@/hooks/useRelayChainBlockNumber'

export type ProfileState = {
  activeAccount: WalletAccount | undefined
  level: ProfileActionState['level']
  loading: boolean
  error: Error | null
  member: SocietyMemberRecord | undefined
  actionState: ProfileActionState
}

export function useJourneyStatus() {
  const account = useAccount()
  const { info, bids, candidates, memberEntries } = useSociety()
  const address = account.activeAccount?.address
  const member = account.level === 'cyborg'
    ? memberEntries.data?.find(({ accountId }) => isSameAddress(accountId, address))?.member
    : undefined
  const level = getProfileLevel(address, account.level, info.data?.defender, member?.rank)
  const error = bids.error ?? candidates.error ?? memberEntries.error ?? info.error
  const loading = Boolean(address && (account.isLevelLoading || info.isLoading || !info.data))
  return { account, level, member, error, loading, bids, info }
}

export function useProfile(): ProfileState {
  const { account, level, member, error, loading, bids, info } = useJourneyStatus()
  const address = account.activeAccount?.address
  const { search } = useLocation()
  const { state } = useAssetHub()
  const currentBlock = useRelayChainBlockNumber()
  const { votingPeriod, claimPeriod } = useConsts()
  const periodsReady = currentBlock !== undefined && currentBlock !== null && votingPeriod > 0 && claimPeriod > 0
  const voting = periodsReady && isVotingPeriod(votingPeriod, claimPeriod, currentBlock)
  const actionState: ProfileActionState = {
    level,
    connected: Boolean(address),
    ready: !loading && !error && state === ChainState.ready,
    canSign: Boolean(account.txCreator) && !account.isSignerLoading,
    isClaimPeriod: new URLSearchParams(search).get('claim') === 'true' || (periodsReady && !voting),
    isVotingPeriod: voting,
    hasDepositBid: Boolean(bids.data?.some((bid) => isSameAddress(bid.who, address) && bid.kind.type === 'Deposit')),
    hasDefender: Boolean(info.data?.defender)
  }

  return { activeAccount: account.activeAccount, level, loading, error, member, actionState }
}
