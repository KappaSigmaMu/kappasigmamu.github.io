import type { Transaction, TxCreator } from 'polkadot-api'
import { Subscription } from 'rxjs'
import type { ExtrinsicResult } from '@/chain/types'
import { describeError } from '@/notifications/errors'
import { notify } from '@/notifications/store'

export type StatusChangeHandler = (result: ExtrinsicResult) => void

export type SubmitTxOptions = {
  /** Action name shown while the transaction runs, e.g. "Vote on candidate". */
  label: string
  /** Title once the transaction is finalized, e.g. "Approval vote sent". */
  successText: string
  onStatusChange?: StatusChangeHandler
}

const CANCELLED = /cancel|reject|denied|declin/i

/**
 * Flattens a nested enum into a code:
 * `{ type: 'Module', value: { type: 'Society', value: { type: 'AlreadyMember' } } }` becomes `Society.AlreadyMember`;
 * `{ type: 'Invalid', value: { type: 'Payment' } }` becomes `Invalid.Payment`.
 */
const errorCode = (error: unknown): string => {
  const parts: string[] = []
  let node = error
  while (node && typeof node === 'object' && 'type' in node) {
    parts.push(String(node.type))
    node = 'value' in node ? node.value : undefined
  }
  if (parts[0] === 'Module') parts.shift()
  return parts.join('.') || 'Unknown'
}

/** PAPI rejects invalid transactions with an error carrying `{ error: { type: 'Invalid', value: … } }`. */
const invalidCode = (error: unknown): string | undefined =>
  error && typeof error === 'object' && 'error' in error && error.error && typeof error.error === 'object'
    ? errorCode(error.error)
    : undefined

let sequence = 0

/**
 * Signs, submits and tracks a transaction in the notification center.
 * Resolves once the transaction is in a best block (or failed), so callers can refetch;
 * the notification keeps following it until finalization.
 */
export function submitTx(tx: Transaction, txCreator: TxCreator | undefined, options: SubmitTxOptions): Promise<void> {
  const { label, successText, onStatusChange } = options
  const id = `tx-${Date.now()}-${++sequence}`
  const retry = () => void submitTx(tx, txCreator, options)

  if (!txCreator) {
    notify.upsert(id, { kind: 'tx', status: 'error', title: `${label} failed`, detail: 'Connect a wallet first.' })
    onStatusChange?.({ status: 'error' })
    return Promise.resolve()
  }

  notify.upsert(id, {
    kind: 'tx',
    status: 'pending',
    stage: 'signing',
    title: label,
    detail: 'Confirm in your wallet…'
  })
  onStatusChange?.({ status: 'loading' })

  let resolve: () => void = () => undefined
  const promise = new Promise<void>((settle) => {
    resolve = settle
  })
  let broadcast = false
  let included = false
  // Holder subscription: if the watcher settles synchronously, the inner one is closed as soon as it is added.
  const subscription = new Subscription()
  const stop = () => subscription.unsubscribe()

  const fail = (code: string) => {
    const { message, technical } = describeError(code)
    notify.upsert(id, { status: 'error', title: `${label} failed`, detail: message, technical, retryable: true }, retry)
    if (!included) onStatusChange?.({ status: 'error' })
    stop()
    resolve()
  }

  subscription.add(
    tx.createSubmitAndWatch(txCreator).subscribe({
      next: (event) => {
        switch (event.type) {
          case 'created':
            notify.upsert(id, { stage: 'submitted', txHash: event.txHash, detail: 'Signed · sending to the network' })
            return
          case 'broadcasted':
            broadcast = true
            notify.upsert(id, { stage: 'submitted', txHash: event.txHash, detail: 'Sent · waiting for a block' })
            return
          case 'notInBestBlock':
            if (included) notify.upsert(id, { stage: 'submitted', detail: 'Block reorganized · waiting for a block' })
            return
          case 'inBestBlock':
            if (!event.ok) return fail(errorCode(event.dispatchError))
            notify.upsert(id, {
              stage: 'inBlock',
              txHash: event.txHash,
              block: event.block.number,
              detail: `Included in block #${event.block.number.toLocaleString('en-US')} · waiting for finality`
            })
            if (!included) {
              included = true
              onStatusChange?.({ status: 'success' })
              resolve()
            }
            return
          case 'finalized':
            if (!event.ok) return fail(errorCode(event.dispatchError))
            notify.upsert(id, {
              status: 'success',
              stage: 'finalized',
              title: successText,
              txHash: event.txHash,
              block: event.block.number,
              detail: `Finalized in block #${event.block.number.toLocaleString('en-US')}`
            })
            if (!included) onStatusChange?.({ status: 'success' })
            stop()
            resolve()
        }
      },
      error: (error: unknown) => {
        console.error(error)
        const message = error instanceof Error ? error.message : String(error)
        if (!broadcast && CANCELLED.test(message)) {
          notify.upsert(id, {
            status: 'info',
            title: `${label} cancelled`,
            detail: 'You declined the request in your wallet.'
          })
          onStatusChange?.({ status: 'error' })
          resolve()
          return
        }
        if (broadcast && !invalidCode(error)) {
          notify.upsert(id, {
            status: 'unknown',
            title: `${label}: no answer`,
            detail: 'The connection dropped after sending. It may still land; check the explorer before retrying.',
            technical: message
          })
          if (!included) onStatusChange?.({ status: 'error' })
          resolve()
          return
        }
        fail(invalidCode(error) ?? message)
      }
    })
  )

  return promise
}
