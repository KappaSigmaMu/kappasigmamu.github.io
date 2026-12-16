import { useEffect, useMemo } from 'react'
import type { IndexTask } from './NotificationCenter'
import { useAccount } from '@/account/AccountContext'
import { useAssetHub } from '@/chain/ChainProvider'
import { useChainQuery } from '@/chain/hooks'
import { getClaimedIndices, onIndicesChange } from '@/chain/indices'
import { accountIndexToString, isSameAddress } from '@/chain/ss58'

/** Account-index onboarding: claim, then freeze. Undefined until an account is connected and indices load. */
export function useIndexTask(): IndexTask | undefined {
  const { api } = useAssetHub()
  const { activeAccount } = useAccount()
  const address = activeAccount?.address
  const claimed = useChainQuery(() => (api && address ? getClaimedIndices(api) : undefined), [api, address])
  const { refetch } = claimed

  useEffect(() => onIndicesChange(refetch), [refetch])

  return useMemo(() => {
    if (!address || !claimed.data) return undefined
    for (const [index, assignment] of claimed.data) {
      if (isSameAddress(assignment.owner, address)) {
        return { phase: assignment.frozen ? 'done' : 'freeze', index: accountIndexToString(index) }
      }
    }
    return { phase: 'claim' }
  }, [address, claimed.data])
}
