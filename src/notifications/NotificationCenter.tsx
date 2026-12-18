import { useEffect, useRef, useState } from 'react'
import { FaArrowUpRightFromSquare, FaBell } from 'react-icons/fa6'
import styled from 'styled-components'
import { ActionButton, ActionLink, explorerUrl, StageProgress, STATUS_COLOR, StatusIcon } from './parts'
import { notify, useActivity, type ActivityEntry } from './store'
import { productionProviders } from '@/helpers/providers'
import { txTestId } from '@/helpers/test-utils/testIds'

export type IndexPhase = 'claim' | 'freeze' | 'done'
export type IndexTask = { phase: IndexPhase; index?: string }

const AUTO_CLOSE_MS = 6000
const ALTERNATIVE = productionProviders[1]

const providerUrl = (rpc: string) => {
  const url = new URL(window.location.href)
  url.searchParams.set('rpc', rpc)
  return url.toString()
}
const INDEX_COLOR = '#ffc107'

const ago = (time: number) => {
  const seconds = Math.max(0, Math.round((Date.now() - time) / 1000))
  if (seconds < 10) return 'now'
  if (seconds < 60) return `${seconds}s`
  if (seconds < 3600) return `${Math.round(seconds / 60)}m`
  if (seconds < 86400) return `${Math.round(seconds / 3600)}h`
  return `${Math.round(seconds / 86400)}d`
}

const IndexCard = ({ task, busy, onAction }: { task: IndexTask; busy: boolean; onAction: () => void }) => {
  const claim = task.phase === 'claim'
  return (
    <Pinned data-test="index-card">
      <div className="pin">Action needed</div>
      <div className="title">{claim ? 'Claim your account index' : `Freeze index ${task.index ?? ''}`}</div>
      <div className="detail">
        {claim
          ? 'Step 1 of 2. An index is a short, human-friendly alias for your account.'
          : 'Step 2 of 2. Freeze it so the index stays yours permanently.'}
      </div>
      <div className="steps" aria-hidden="true">
        <i style={{ background: INDEX_COLOR }} />
        <i style={{ background: claim ? '#555' : INDEX_COLOR }} />
      </div>
      <ActionButton type="button" onClick={onAction} disabled={busy} className="mt-2">
        {busy ? 'Waiting for transaction…' : claim ? 'Choose an index' : 'Freeze index'}
      </ActionButton>
    </Pinned>
  )
}

const Row = ({ entry }: { entry: ActivityEntry }) => {
  const [open, setOpen] = useState(false)
  const expandable = Boolean(entry.technical || entry.txHash || entry.retryable)
  const switchUrl = entry.kind === 'connection' && entry.status === 'error' ? providerUrl(ALTERNATIVE.url) : undefined
  const details = [entry.technical, entry.txHash && `tx ${entry.txHash}`, entry.block && `block #${entry.block}`]
    .filter(Boolean)
    .join('\n')

  return (
    <Item $open={open} data-test={entry.kind === 'tx' ? txTestId(entry) : `notice-${entry.status}`}>
      <button
        type="button"
        className="head"
        onClick={() => expandable && setOpen(!open)}
        aria-expanded={expandable ? open : undefined}
      >
        <span className="icon">
          <StatusIcon status={entry.status} />
        </span>
        <span className="main">
          <span className="title" data-test="tx-message">
            {entry.title}
          </span>
          {entry.detail && <span className="detail">{entry.detail}</span>}
          {entry.status === 'pending' && <StageProgress entry={entry} />}
        </span>
        <span className="time">{ago(entry.updatedAt)}</span>
      </button>
      {(open || switchUrl || (entry.retryable && entry.status === 'error')) && (
        <div className="more">
          {open && details && <pre>{details}</pre>}
          <div className="actions">
            {entry.retryable && (
              <ActionButton type="button" onClick={() => notify.retry(entry.id)}>
                Retry
              </ActionButton>
            )}
            {switchUrl && <ActionLink href={switchUrl}>Switch provider ({ALTERNATIVE.name})</ActionLink>}
            {entry.txHash && (
              <ActionLink href={explorerUrl(entry.txHash)} target="_blank" rel="noreferrer">
                Subscan <FaArrowUpRightFromSquare size={10} />
              </ActionLink>
            )}
            {open && (
              <ActionLink
                as="button"
                type="button"
                className="plain"
                onClick={() =>
                  navigator.clipboard?.writeText([entry.title, entry.detail, details].filter(Boolean).join('\n'))
                }
              >
                Copy details
              </ActionLink>
            )}
          </div>
        </div>
      )}
    </Item>
  )
}

const Group = ({ label, entries }: { label: string; entries: ActivityEntry[] }) =>
  entries.length > 0 ? (
    <section>
      <GroupLabel>{label}</GroupLabel>
      {entries.map((entry) => (
        <Row key={entry.id} entry={entry} />
      ))}
    </section>
  ) : null

/**
 * Bell + panel. Replaces the account-index warning icon and the toasts:
 * opens by itself (without taking focus) when a transaction starts or something fails,
 * closes by itself once everything succeeded, and keeps the history.
 */
const NotificationCenter = ({
  indexTask,
  indexBusy = false,
  onIndexAction
}: {
  indexTask?: IndexTask
  indexBusy?: boolean
  onIndexAction?: () => void
}) => {
  const { entries, pulse } = useActivity()
  const [open, setOpen] = useState(false)
  const [auto, setAuto] = useState(false)
  const [hover, setHover] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const lastPulse = useRef(pulse)

  const pending = entries.filter((entry) => entry.status === 'pending')
  const reconnecting = entries.some((entry) =>
    entry.kind === 'connection' && (entry.status === 'pending' || entry.status === 'error')
  )
  const unseen = entries.filter((entry) => !entry.seen && (entry.status === 'error' || entry.status === 'unknown'))
  const indexOpen = Boolean(indexTask && indexTask.phase !== 'done')
  const latest = entries.reduce<ActivityEntry | undefined>(
    (best, entry) => (!best || entry.updatedAt > best.updatedAt ? entry : best),
    undefined
  )
  const urgent = latest?.status === 'error' || latest?.status === 'unknown'

  useEffect(() => {
    if (pulse === lastPulse.current) return
    lastPulse.current = pulse
    setOpen(true)
    setAuto(true)
  }, [pulse])

  useEffect(() => {
    if (!open || !auto || hover || reconnecting || pending.length > 0 || unseen.length > 0) return
    const timer = setTimeout(() => setOpen(false), AUTO_CLOSE_MS)
    return () => clearTimeout(timer)
  }, [open, auto, hover, reconnecting, pending.length, unseen.length, latest?.updatedAt])

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!reconnecting && !root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, reconnecting])

  const toggle = () => {
    setAuto(false)
    setOpen(!open)
    if (!open) notify.markAllSeen()
  }

  const label = [
    'Notifications',
    pending.length && `${pending.length} in progress`,
    unseen.length && `${unseen.length} need attention`,
    indexOpen && 'account index not finished'
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <Root ref={root}>
      <span className="visually-hidden" role="status">
        {urgent || !latest ? '' : `${latest.title}. ${latest.detail ?? ''}`}
      </span>
      <span className="visually-hidden" role="alert">
        {urgent && latest ? `${latest.title}. ${latest.detail ?? ''}` : ''}
      </span>
      <Bell
        type="button"
        onClick={toggle}
        aria-label={label}
        aria-expanded={open}
        aria-controls="notification-panel"
        $index={indexOpen}
        data-test="notification-bell"
      >
        <FaBell aria-hidden="true" />
        {pending.length > 0 && <i className="ring" />}
        {unseen.length > 0 ? <b className="count">{unseen.length}</b> : indexOpen && <b className="count index">!</b>}
      </Bell>

      {open && (
        <Panel
          id="notification-panel"
          role="region"
          aria-label="Notifications"
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onPointerDown={notify.markAllSeen}
          data-test="notification-panel"
        >
          <header>
            <strong>Notifications</strong>
            {entries.some((entry) => entry.status !== 'pending') && (
              <ActionLink as="button" type="button" className="plain" onClick={notify.clearCompleted}>
                Clear completed
              </ActionLink>
            )}
          </header>
          <div className="scroll">
            {indexTask && indexTask.phase !== 'done' && (
              <IndexCard task={indexTask} busy={indexBusy} onAction={() => onIndexAction?.()} />
            )}
            <Group label="In progress" entries={pending} />
            <Group label="Recent" entries={entries.filter((entry) => entry.status !== 'pending')} />
            {entries.length === 0 && !indexOpen && (
              <p className="empty">Nothing yet. Transactions and network events show up here.</p>
            )}
          </div>
          <footer>Last 20 entries are kept on this device</footer>
        </Panel>
      )}
    </Root>
  )
}

const Root = styled.div`
  position: relative;
`

const Bell = styled.button<{ $index: boolean }>`
  position: relative;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid ${({ $index }) => ($index ? INDEX_COLOR : '#495057')};
  background: transparent;
  color: ${({ $index }) => ($index ? INDEX_COLOR : '#fff')};

  .ring {
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    border: 2px solid transparent;
    border-top-color: ${STATUS_COLOR.pending};
    animation: bell-spin 1s linear infinite;
  }

  .count {
    position: absolute;
    top: -5px;
    right: -5px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    border-radius: 999px;
    background: ${STATUS_COLOR.error};
    color: #fff;
    font-size: 0.65rem;
    display: grid;
    place-items: center;
  }

  .count.index {
    background: ${INDEX_COLOR};
    color: #212529;
  }

  @keyframes bell-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ring {
      animation: none;
    }
  }
`

const Panel = styled.div`
  position: absolute;
  z-index: 1080;
  top: calc(100% + 10px);
  right: 0;
  width: 380px;
  max-width: calc(100vw - 16px);
  background: #212529;
  color: #fff;
  border: 1px solid #495057;
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
  overflow: hidden;

  @media (max-width: 575.98px) {
    position: fixed;
    top: 60px;
    left: 8px;
    right: 8px;
    width: auto;
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid #343a40;
  }

  .scroll {
    max-height: min(60vh, 520px);
    overflow-y: auto;
  }

  .empty {
    margin: 0;
    padding: 20px 16px;
    color: #adb5bd;
    font-size: 0.85rem;
  }

  footer {
    padding: 8px 16px;
    border-top: 1px solid #343a40;
    font-size: 0.72rem;
    color: #adb5bd;
  }

  .plain {
    background: none;
    border: 0;
    padding: 0;
  }
`

const Pinned = styled.div`
  margin: 12px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid ${INDEX_COLOR};
  background: rgba(255, 193, 7, 0.08);

  .pin {
    font-size: 0.65rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${INDEX_COLOR};
  }

  .title {
    font-weight: 600;
    margin-top: 2px;
  }

  .detail {
    color: #ced4da;
    font-size: 0.8rem;
    margin-top: 2px;
  }

  .steps {
    display: flex;
    gap: 4px;
    margin-top: 8px;
  }

  .steps i {
    flex: 1;
    height: 3px;
    border-radius: 2px;
  }
`

const GroupLabel = styled.div`
  padding: 10px 16px 4px;
  font-size: 0.68rem;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #adb5bd;
`

const Item = styled.div<{ $open: boolean }>`
  border-top: 1px solid #2c3136;
  background: ${({ $open }) => ($open ? '#272b30' : 'transparent')};

  .head {
    display: flex;
    gap: 10px;
    width: 100%;
    padding: 10px 16px;
    background: none;
    border: 0;
    color: inherit;
    text-align: left;
  }

  .icon {
    flex: none;
    width: 18px;
    display: grid;
    place-items: center;
    margin-top: 2px;
  }

  .main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .title {
    font-weight: 600;
  }

  .detail,
  .time {
    color: #adb5bd;
    font-size: 0.78rem;
  }

  .more {
    padding: 0 16px 12px 44px;
  }

  pre {
    margin: 0 0 8px;
    padding: 7px 9px;
    border-radius: 6px;
    background: #1a1d20;
    color: #d0d4d8;
    font-size: 0.7rem;
    white-space: pre-wrap;
    word-break: break-all;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 12px;
    align-items: center;
  }

  .plain {
    background: none;
    border: 0;
    padding: 0;
  }
`

export { NotificationCenter }
