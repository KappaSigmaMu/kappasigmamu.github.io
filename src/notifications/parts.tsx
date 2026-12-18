import { Spinner } from 'react-bootstrap'
import { FaCheck, FaCircleExclamation, FaCircleInfo, FaQuestion } from 'react-icons/fa6'
import styled from 'styled-components'
import type { ActivityEntry, ActivityStatus, TxStage } from './store'

export const STATUS_COLOR: Record<ActivityStatus, string> = {
  pending: '#E6007A',
  success: '#28a745',
  error: '#dc3545',
  unknown: '#ffc107',
  info: '#adb5bd'
}

export const explorerUrl = (hash: string) => `https://assethub-kusama.subscan.io/extrinsic/${hash}`

export const StatusIcon = ({ status }: { status: ActivityStatus }) => {
  const color = STATUS_COLOR[status]
  if (status === 'pending') return <Spinner size="sm" animation="border" style={{ color, width: 16, height: 16 }} />
  const Icon =
    status === 'success'
      ? FaCheck
      : status === 'error'
        ? FaCircleExclamation
        : status === 'unknown'
          ? FaQuestion
          : FaCircleInfo
  return <Icon aria-hidden="true" style={{ color }} />
}

const STAGE_ORDER: TxStage[] = ['signing', 'submitted', 'inBlock', 'finalized']
const STAGES: { key: TxStage; label: string }[] = [
  { key: 'signing', label: 'Sign' },
  { key: 'submitted', label: 'In block' },
  { key: 'inBlock', label: 'Finalized' }
]

export const StageProgress = ({ entry }: { entry: ActivityEntry }) => {
  if (entry.kind !== 'tx' || !entry.stage) return null
  const current = STAGE_ORDER.indexOf(entry.stage)
  return (
    <Stages aria-hidden="true">
      <div className="bars">
        {STAGES.map(({ key }, index) => {
          const done = index < current || entry.stage === 'finalized'
          const active = index === current && entry.status === 'pending'
          const failed = index === current && entry.status === 'error'
          const color = failed
            ? STATUS_COLOR.error
            : done
              ? STATUS_COLOR.success
              : active
                ? STATUS_COLOR.pending
                : '#555'
          return <i key={key} style={{ background: color }} />
        })}
      </div>
      <div className="labels">
        {STAGES.map(({ key, label }) => (
          <span key={key}>{label}</span>
        ))}
      </div>
    </Stages>
  )
}

const Stages = styled.div`
  margin-top: 8px;

  .bars {
    display: flex;
    gap: 4px;
  }

  .bars i {
    height: 3px;
    flex: 1;
    border-radius: 2px;
  }

  .labels {
    display: flex;
    justify-content: space-between;
    margin-top: 3px;
    font-size: 0.65rem;
    color: #adb5bd;
  }
`

export const ActionLink = styled.a`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 0.78rem;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`

export const ActionButton = styled.button`
  color: #fff;
  background: transparent;
  border: 1px solid #6c757d;
  border-radius: 6px;
  padding: 2px 10px;
  font-size: 0.78rem;

  &:hover {
    border-color: #fff;
  }
`
