import { getSocietyPeriods } from '@/components/rotation-bar/helpers/periods'
import { useConsts } from '@/hooks/useConsts'
import { useRelayChainBlockNumber } from '@/hooks/useRelayChainBlockNumber'

export function useSocietyPeriods() {
  const currentBlock = useRelayChainBlockNumber()
  const { votingPeriod, claimPeriod, challengePeriod } = useConsts()
  return getSocietyPeriods(currentBlock, votingPeriod, claimPeriod, challengePeriod)
}
