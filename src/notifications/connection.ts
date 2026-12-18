import { useEffect, useRef } from 'react'
import { notify } from './store'
import { ChainState, type ChainConnection } from '@/chain/ChainProvider'

export type ConnectionPhase = 'connecting' | 'ready' | 'offline'
export type ConnectionView = { phase: ConnectionPhase; provider: string | null; block?: number }

export const CONNECTION_ID = 'connection'
const GRACE_MS = 8000

export const toConnectionView = (connection: ChainConnection): ConnectionView => ({
  phase:
    connection.state === ChainState.ready
      ? 'ready'
      : connection.state === ChainState.error || connection.state === ChainState.disconnected
        ? 'offline'
        : 'connecting',
  provider: connection.activeProviderEndpoint
})

const host = (url: string | null) => {
  try {
    return url ? new URL(url).host : 'the provider'
  } catch {
    return 'the provider'
  }
}

// The initial handshake is quiet. A retry can start before the first error's grace period ends.
export function useConnectionNotice(view: ConnectionView) {
  const attempt = useRef<'first' | 'failed' | 'retrying' | 'ready'>('first')
  const { phase, provider } = view

  useEffect(() => {
    if (phase === 'ready') {
      const recovered = attempt.current === 'retrying'
      attempt.current = 'ready'
      if (recovered) {
        notify.upsert(CONNECTION_ID, {
          kind: 'connection',
          status: 'success',
          title: 'Back online',
          detail: `Connected to ${host(provider)}.`
        })
      }
      return
    }

    if (phase === 'connecting') {
      if (attempt.current === 'first') return
      attempt.current = 'retrying'
      notify.upsert(CONNECTION_ID, {
        kind: 'connection',
        status: 'pending',
        title: 'Reconnecting…',
        detail: host(provider)
      })
      return
    }

    if (phase === 'offline') {
      const raise = () => {
        attempt.current = 'retrying'
        notify.upsert(CONNECTION_ID, {
          kind: 'connection',
          status: 'error',
          title: "Can't reach Kusama",
          detail: `${host(provider)} is not responding. Retrying automatically.`
        })
      }
      if (attempt.current === 'ready' || attempt.current === 'retrying') {
        raise()
        return
      }
      attempt.current = 'failed'
      const timer = setTimeout(raise, GRACE_MS)
      return () => clearTimeout(timer)
    }
  }, [phase, provider])
}
