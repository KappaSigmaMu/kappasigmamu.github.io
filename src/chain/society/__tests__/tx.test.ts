import type { Transaction, TxCreator, TxEvent } from 'polkadot-api'
import { Subject } from 'rxjs'
import { submitTx, type StatusChangeHandler } from '@/chain/society/tx'
import { getActivity, notify } from '@/notifications/store'

const txCreator: TxCreator = jest.fn()
const txHash = '0x1234'
const block = { hash: '0xabcd', number: 1234, index: 0 }

const event = (value: object): TxEvent => value as TxEvent

const setup = () => {
  const events = new Subject<TxEvent>()
  const onStatusChange = jest.fn() as jest.MockedFunction<StatusChangeHandler>
  const tx = { createSubmitAndWatch: jest.fn(() => events) } as unknown as Transaction
  const completion = submitTx(tx, txCreator, {
    label: 'Claim membership',
    successText: 'Claim request sent',
    onStatusChange
  })
  return { events, onStatusChange, completion }
}

const latest = () => getActivity().entries[0]

describe('submitTx', () => {
  beforeEach(() => notify.reset())

  it('asks for a signature, then reports success at inclusion and keeps following until finality', async () => {
    const { events, onStatusChange, completion } = setup()
    expect(latest()).toMatchObject({ kind: 'tx', status: 'pending', stage: 'signing', title: 'Claim membership' })
    expect(onStatusChange).toHaveBeenLastCalledWith({ status: 'loading' })

    events.next(event({ type: 'created', txHash }))
    events.next(event({ type: 'broadcasted', txHash }))
    expect(latest()).toMatchObject({ status: 'pending', stage: 'submitted', txHash })

    events.next(event({ type: 'inBestBlock', txHash, ok: true, events: [], block }))
    await completion
    expect(onStatusChange).toHaveBeenLastCalledWith({ status: 'success' })
    expect(latest()).toMatchObject({ status: 'pending', stage: 'inBlock', block: 1234 })
    expect(events.observed).toBe(true)

    events.next(event({ type: 'finalized', txHash, ok: true, events: [], block }))
    expect(latest()).toMatchObject({ status: 'success', stage: 'finalized', title: 'Claim request sent' })
    expect(onStatusChange).toHaveBeenCalledTimes(2)
    expect(events.observed).toBe(false)
  })

  it('explains a failed dispatch in plain language and keeps the raw code', async () => {
    const { events, onStatusChange, completion } = setup()
    events.next(
      event({
        type: 'inBestBlock',
        txHash,
        ok: false,
        events: [],
        block,
        dispatchError: { type: 'Module', value: { type: 'Society', value: { type: 'AlreadyMember' } } }
      })
    )
    await completion

    expect(onStatusChange).toHaveBeenLastCalledWith({ status: 'error' })
    expect(latest()).toMatchObject({
      status: 'error',
      title: 'Claim membership failed',
      detail: 'You are already a member of the society.',
      technical: 'Society.AlreadyMember',
      retryable: true
    })
    expect(events.observed).toBe(false)
  })

  it('treats a wallet rejection before broadcast as a cancellation, not a failure', async () => {
    const { events, onStatusChange, completion } = setup()
    events.error(new Error('Cancelled'))
    await completion

    expect(onStatusChange).toHaveBeenLastCalledWith({ status: 'error' })
    expect(latest()).toMatchObject({ status: 'info', title: 'Claim membership cancelled' })
  })

  it('maps an invalid transaction to its reason', async () => {
    const { events, completion } = setup()
    events.error(Object.assign(new Error('Invalid'), { error: { type: 'Invalid', value: { type: 'Payment' } } }))
    await completion

    expect(latest()).toMatchObject({ status: 'error', detail: 'Not enough balance to pay the network fee.' })
  })

  it('reports an unknown outcome when the watcher dies after broadcast', async () => {
    const { events, onStatusChange, completion } = setup()
    events.next(event({ type: 'created', txHash }))
    events.next(event({ type: 'broadcasted', txHash }))
    events.error(new Error('WebSocket closed'))
    await completion

    expect(onStatusChange).toHaveBeenLastCalledWith({ status: 'error' })
    expect(latest()).toMatchObject({ status: 'unknown', txHash })
  })

  it('fails without a wallet', async () => {
    const onStatusChange = jest.fn() as jest.MockedFunction<StatusChangeHandler>
    const tx = { createSubmitAndWatch: jest.fn() } as unknown as Transaction
    await submitTx(tx, undefined, { label: 'Claim membership', successText: 'Claim request sent', onStatusChange })

    expect(tx.createSubmitAndWatch).not.toHaveBeenCalled()
    expect(onStatusChange).toHaveBeenCalledWith({ status: 'error' })
    expect(latest()).toMatchObject({ status: 'error', detail: 'Connect a wallet first.' })
  })
})
