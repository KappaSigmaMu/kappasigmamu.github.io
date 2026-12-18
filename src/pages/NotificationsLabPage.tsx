import type { Transaction, TxCreator, TxEvent } from 'polkadot-api'
import { useEffect, useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import { Observable } from 'rxjs'
import styled from 'styled-components'
import { submitTx } from '@/chain/society/tx'
import type { ConnectionView } from '@/notifications/connection'
import { setDevOverrides } from '@/notifications/devOverrides'
import type { IndexPhase } from '@/notifications/NotificationCenter'
import { notify } from '@/notifications/store'

/**
 * Dev tool (not in production builds): drives the real navbar network menu and notification
 * center through the real `submitTx`, with simulated wallet/chain events.
 */

type Outcome = 'success' | 'dispatchError' | 'invalid' | 'rejected' | 'unknown' | 'stuck'

const SIM_PROVIDER = 'wss://asset-hub-kusama.dotters.network'
const FAKE_SIGNER = {} as TxCreator // never called: the fake transaction emits its own events
let blockHeight = 12_404_900

const randomHash = () => `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`

const rejection = (outcome: Outcome) => {
  if (outcome === 'rejected') return new Error('Cancelled')
  if (outcome === 'invalid')
    return Object.assign(new Error('Invalid transaction'), { error: { type: 'Invalid', value: { type: 'Payment' } } })
  return new Error('WebSocket closed unexpectedly')
}

/**
 * A transaction whose watcher plays the PAPI event sequence for `outcome`.
 * Failures only happen on the first attempt, so "Retry" in the panel succeeds.
 */
const fakeTx = (outcome: Outcome): Transaction => {
  let attempt = 0
  const createSubmitAndWatch = () =>
    new Observable<TxEvent>((subscriber) => {
      const result = attempt++ === 0 ? outcome : 'success'
      const txHash = randomHash()
      const block = { hash: randomHash(), number: ++blockHeight, index: 1 }
      const timers: ReturnType<typeof setTimeout>[] = []
      const at = (ms: number, run: () => void) => timers.push(setTimeout(run, ms))

      if (result === 'rejected' || result === 'invalid') {
        at(1500, () => subscriber.error(rejection(result)))
      } else {
        at(1500, () => subscriber.next({ type: 'created', txHash }))
        at(1800, () => subscriber.next({ type: 'broadcasted', txHash }))
        if (result === 'unknown') {
          at(3500, () => subscriber.error(rejection(result)))
        } else if (result === 'dispatchError') {
          at(4000, () =>
            subscriber.next({
              type: 'inBestBlock',
              txHash,
              ok: false,
              events: [],
              block,
              dispatchError: { type: 'Module', value: { type: 'Society', value: { type: 'AlreadyMember' } } }
            } as TxEvent)
          )
        } else {
          at(4000, () => subscriber.next({ type: 'inBestBlock', txHash, ok: true, events: [], block }))
          if (result === 'success') {
            at(8000, () => {
              subscriber.next({ type: 'finalized', txHash, ok: true, events: [], block })
              subscriber.complete()
            })
          }
        }
      }
      return () => timers.forEach(clearTimeout)
    })
  return { createSubmitAndWatch } as unknown as Transaction
}

const run = (
  outcome: Outcome,
  label = 'Claim membership',
  successText = 'Claim request sent',
  onSuccess?: () => void
) =>
  submitTx(fakeTx(outcome), FAKE_SIGNER, {
    label,
    successText,
    onStatusChange: ({ status }) => status === 'success' && onSuccess?.()
  })

const SCENARIOS: { outcome: Outcome; label: string; hint: string }[] = [
  { outcome: 'success', label: 'Success', hint: 'sign → in block → finalized; the panel closes itself 6s later' },
  { outcome: 'dispatchError', label: 'Failed on-chain', hint: 'readable reason, panel stays open; Retry succeeds' },
  { outcome: 'invalid', label: 'Rejected by node', hint: 'fee payment fails before inclusion' },
  { outcome: 'rejected', label: 'Cancelled in wallet', hint: 'info, not an error' },
  { outcome: 'unknown', label: 'Unknown outcome', hint: 'connection dropped after broadcast: never says “failed”' },
  { outcome: 'stuck', label: 'Stuck before finality', hint: 'stays pending (spinner ring on the bell)' }
]

const INDEX_TX: Record<'claim' | 'freeze', { label: string; successText: string }> = {
  claim: { label: 'Claim account index', successText: 'Index 4Zb claimed' },
  freeze: { label: 'Freeze account index', successText: 'Index 4Zb frozen' }
}

const NotificationsLabPage = () => {
  const [simulateConnection, setSimulateConnection] = useState(true)
  const [connection, setConnection] = useState<ConnectionView>({
    phase: 'ready',
    provider: SIM_PROVIDER,
    block: 12_404_900
  })
  const [simulateIndex, setSimulateIndex] = useState(true)
  const [indexPhase, setIndexPhase] = useState<IndexPhase>('claim')
  const [indexBusy, setIndexBusy] = useState(false)

  const runIndexStep = async (outcome: Outcome = 'success') => {
    if (indexPhase === 'done') return
    const { label, successText } = INDEX_TX[indexPhase]
    setIndexBusy(true)
    await run(outcome, label, successText, () => setIndexPhase(indexPhase === 'claim' ? 'freeze' : 'done'))
    setIndexBusy(false)
  }

  useEffect(() => {
    setDevOverrides({
      connection: simulateConnection ? connection : undefined,
      indexTask: simulateIndex ? { phase: indexPhase, index: '4Zb' } : undefined,
      indexBusy: simulateIndex ? indexBusy : undefined,
      onIndexAction: simulateIndex ? () => void runIndexStep() : undefined
    })
  })

  useEffect(() => () => setDevOverrides({}), [])

  const setPhase = (phase: ConnectionView['phase']) => setConnection((previous) => ({ ...previous, phase }))
  const burst = () =>
    SCENARIOS.slice(0, 5).forEach(({ outcome }, index) => setTimeout(() => void run(outcome), index * 300))

  return (
    <Page className="container">
      <h1 className="h3">Notifications lab</h1>
      <Lead>
        Dev tool (not in production builds). The buttons run the real <code>submitTx</code> against simulated wallet and
        chain events, so everything shows up in the real navbar: the network menu and the bell.
      </Lead>

      <Section>Transactions</Section>
      <Grid>
        {SCENARIOS.map(({ outcome, label, hint }) => (
          <Scenario key={outcome}>
            <Button variant="outline-light" size="sm" onClick={() => void run(outcome)} data-test={`lab-${outcome}`}>
              {label}
            </Button>
            <Hint>{hint}</Hint>
          </Scenario>
        ))}
        <Scenario>
          <Button variant="outline-light" size="sm" onClick={burst}>
            Burst of 5
          </Button>
          <Hint>all five queue under “In progress”; the panel scrolls</Hint>
        </Scenario>
      </Grid>

      <Section>Connection</Section>
      <Form.Check
        type="switch"
        id="lab-simulate-connection"
        label="Simulate connection (off: the network menu shows the real chain state)"
        checked={simulateConnection}
        onChange={(event) => setSimulateConnection(event.target.checked)}
        className="mb-2"
      />
      <Grid>
        <Scenario>
          <Button
            variant="outline-light"
            size="sm"
            disabled={!simulateConnection}
            onClick={() => setPhase('connecting')}
          >
            Connecting
          </Button>
          <Hint>quiet on first connection; retries keep notifications open</Hint>
        </Scenario>
        <Scenario>
          <Button variant="outline-light" size="sm" disabled={!simulateConnection} onClick={() => setPhase('ready')}>
            Ready
          </Button>
          <Hint>after an outage: “Back online” replaces the error</Hint>
        </Scenario>
        <Scenario>
          <Button variant="outline-light" size="sm" disabled={!simulateConnection} onClick={() => setPhase('offline')}>
            Offline
          </Button>
          <Hint>
            panel opens with “Switch provider” at once after a working connection; on a first load only after 8s
          </Hint>
        </Scenario>
      </Grid>

      <Section>Account index</Section>
      <Form.Check
        type="switch"
        id="lab-simulate-index"
        label="Simulate index task (off: the real account's index state)"
        checked={simulateIndex}
        onChange={(event) => setSimulateIndex(event.target.checked)}
        className="mb-2"
      />
      <Grid>
        <Scenario>
          <Button variant="outline-light" size="sm" disabled={!simulateIndex} onClick={() => void runIndexStep()}>
            Next index step ({indexPhase})
          </Button>
          <Hint>same as the card’s button: claim, then freeze; the bell stays yellow until frozen</Hint>
        </Scenario>
        <Scenario>
          <Button
            variant="outline-light"
            size="sm"
            disabled={!simulateIndex || indexPhase === 'done'}
            onClick={() => void runIndexStep('dispatchError')}
          >
            Index step fails
          </Button>
          <Hint>the pinned card survives failures</Hint>
        </Scenario>
      </Grid>

      <Section>Other</Section>
      <Grid>
        <Scenario>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => {
              notify.reset()
              setIndexPhase('claim')
              setPhase('ready')
            }}
          >
            Reset everything
          </Button>
          <Hint>clears the history (kept in localStorage) and restarts the index task</Hint>
        </Scenario>
      </Grid>
    </Page>
  )
}

const Page = styled.main`
  padding-top: 32px;
  padding-bottom: 64px;
  color: #fff;
`

const Lead = styled.p`
  color: #adb5bd;
  max-width: 760px;
`

const Section = styled.h2.attrs({ className: 'h6 text-uppercase mt-4' })`
  color: #adb5bd;
  letter-spacing: 0.06em;
`

const Hint = styled.small`
  color: #adb5bd;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 12px;
`

const Scenario = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
`

export { NotificationsLabPage }
