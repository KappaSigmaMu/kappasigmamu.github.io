import { distinctUntilChanged } from 'rxjs'
import styled from 'styled-components'
import { useAssetHub } from '@/chain/ChainProvider'
import type { TimeParts } from '@/chain/format'
import { useChainSub } from '@/chain/hooks'
import { LinkWithQuery } from '@/components/LinkWithQuery'
import { useSocietyPeriods } from '@/hooks/useSocietyPeriods'

const formatRemaining = ({ days, hours, minutes, seconds }: TimeParts) =>
  `${days}d ${hours}h ${minutes}m ${seconds}s`

export function SocietyPeriods() {
  const { api } = useAssetHub()
  const periods = useSocietyPeriods()
  const round = useChainSub(
    () => api?.query.Society.RoundCount.watchValue({ at: 'best' }).pipe(
      distinctUntilChanged((previous, current) => previous.value === current.value)
    ),
    [api]
  )

  return (
    <PeriodPanel aria-label="Society periods">
      <Labels>
        <span data-test="dashboard-round">ROUND <RoundNumber>{round.data?.value ?? '—'}</RoundNumber></span>
        <LinkWithQuery to="/guide">Cyborg guide</LinkWithQuery>
      </Labels>
      {periods ? (
        <>
          <PeriodProgress
            title={periods.isVoting ? 'Voting Period' : 'Claim Period'}
            info={periods.isVoting ? periods.voting : periods.claim}
          />
          <PeriodProgress title="Challenge Period" info={periods.challenge} />
        </>
      ) : <span role="status">Loading periods…</span>}
    </PeriodPanel>
  )
}

function PeriodProgress({ title, info }: {
  title: string
  info: { percentageDone: number; time: TimeParts }
}) {
  const remaining = formatRemaining(info.time)
  return (
    <div>
      <Labels><span>{title}</span><Time>{remaining} remaining</Time></Labels>
      <ProgressTrack
        role="progressbar"
        aria-label={`${title} progress`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(info.percentageDone)}
        aria-valuetext={`${remaining} remaining`}
      >
        <ProgressValue $percentage={info.percentageDone} />
      </ProgressTrack>
    </div>
  )
}

const PeriodPanel = styled.section`
  min-width: 0;
  display: grid;
  gap: 12px;
  margin: 20px 0;
  color: ${(props) => props.theme.colors.white};
  font-size: 0.875rem;

  a { color: ${(props) => props.theme.colors.secondary}; }
`

const Labels = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 12px;
`

const RoundNumber = styled.strong`
  color: ${(props) => props.theme.colors.secondary};
`

const Time = styled.span`
  color: ${(props) => props.theme.colors.grey};
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
`

const ProgressTrack = styled.div`
  height: 8px;
  margin-top: 4px;
  overflow: hidden;
  border-radius: 3px;
  background: ${(props) => props.theme.colors.darkGrey};
`

const ProgressValue = styled.div<{ $percentage: number }>`
  width: ${(props) => props.$percentage}%;
  height: 100%;
  border-radius: inherit;
  background: ${(props) => props.theme.colors.secondary};
  transition: width 300ms ease;
`
