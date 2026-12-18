import { useSyncExternalStore } from 'react'

export type ActivityStatus = 'pending' | 'success' | 'error' | 'unknown' | 'info'
export type ActivityKind = 'tx' | 'connection' | 'info'
export type TxStage = 'signing' | 'submitted' | 'inBlock' | 'finalized'

export type ActivityEntry = {
  id: string
  kind: ActivityKind
  status: ActivityStatus
  stage?: TxStage
  title: string
  detail?: string
  technical?: string
  txHash?: string
  block?: number
  retryable?: boolean
  createdAt: number
  updatedAt: number
  seen: boolean
}

export type ActivityPatch = Partial<Omit<ActivityEntry, 'id' | 'createdAt' | 'updatedAt' | 'seen'>>

type State = { entries: ActivityEntry[]; pulse: number }

const STORAGE_KEY = 'ksm-activity'
const MAX_ENTRIES = 20
const RELOADED_DETAIL = 'The page was reloaded before the result was known. Check the explorer before retrying.'

const retries = new Map<string, () => void>()
const listeners = new Set<() => void>()

const load = (): ActivityEntry[] => {
  try {
    const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? (JSON.parse(raw) as ActivityEntry[]) : []
    // A retry belongs to the previous page, not the new page's first connection attempt.
    return parsed
      .filter((entry) => entry.kind !== 'connection' || entry.status === 'success')
      .map((entry) =>
        entry.status === 'pending'
          ? { ...entry, status: 'unknown', detail: RELOADED_DETAIL, retryable: false, seen: false }
          : { ...entry, retryable: false }
      )
  } catch {
    return []
  }
}

let state: State = { entries: load(), pulse: 0 }

const commit = (next: State) => {
  state = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next.entries))
  } catch {
    // storage unavailable: history is session-only
  }
  listeners.forEach((listener) => listener())
}

const upsert = (id: string, patch: ActivityPatch, retry?: () => void) => {
  const fields = patch
  const now = Date.now()
  const existing = state.entries.find((entry) => entry.id === id)
  const status = fields.status ?? existing?.status ?? 'info'
  const needsAttention = status === 'error' || status === 'unknown'
  const merged: ActivityEntry = {
    kind: 'info',
    title: '',
    ...existing,
    ...fields,
    id,
    status,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    seen: existing && !(needsAttention && existing.status !== status) ? existing.seen : !needsAttention
  }
  if (retry) retries.set(id, retry)

  const entries = existing
    ? state.entries.map((entry) => (entry.id === id ? merged : entry))
    : [merged, ...state.entries]
  const kept = entries.filter((entry, index) => index < MAX_ENTRIES || entry.status === 'pending')
  const statusChanged = existing?.status !== status
  const raisesAttention =
    (!existing && merged.kind === 'tx') || (statusChanged && (needsAttention || merged.kind === 'connection'))
  commit({ entries: kept, pulse: raisesAttention ? state.pulse + 1 : state.pulse })
}

export const notify = {
  upsert,
  /** One-off notice outside a transaction; errors open the panel. Reusing `id` replaces the previous notice. */
  message: (
    status: 'success' | 'error' | 'info',
    title: string,
    {
      detail,
      id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    }: { detail?: string; id?: string } = {}
  ) => upsert(id, { kind: 'info', status, title, detail }),
  markAllSeen: () => {
    if (state.entries.some((entry) => !entry.seen)) {
      commit({ ...state, entries: state.entries.map((entry) => ({ ...entry, seen: true })) })
    }
  },
  clearCompleted: () => commit({ ...state, entries: state.entries.filter((entry) => entry.status === 'pending') }),
  reset: () => {
    retries.clear()
    commit({ entries: [], pulse: state.pulse })
  },
  retry: (id: string) => retries.get(id)?.()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const getActivity = (): State => state

export const useActivity = (): State => useSyncExternalStore(subscribe, getActivity)
