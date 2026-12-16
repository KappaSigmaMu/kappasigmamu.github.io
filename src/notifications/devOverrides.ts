import { useSyncExternalStore } from 'react'
import type { ConnectionView } from './connection'
import type { IndexTask } from './NotificationCenter'

/** Lets the dev-only notifications lab drive the real navbar. Compiled to a constant in production builds. */
export type DevOverrides = {
  connection?: ConnectionView
  /** `null` hides the index card; `undefined` uses the real chain state. */
  indexTask?: IndexTask | null
  indexBusy?: boolean
  onIndexAction?: () => void
}

const EMPTY: DevOverrides = {}
let overrides = EMPTY
const listeners = new Set<() => void>()

export const setDevOverrides = (next: DevOverrides) => {
  overrides = next
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const useDevOverrides =
  process.env.NODE_ENV === 'production' ? () => EMPTY : () => useSyncExternalStore(subscribe, () => overrides)
