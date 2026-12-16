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

/**
 * First load stays quiet (pill only). A notification appears when a failure outlives
 * a grace period, or immediately when a connection that worked is lost.
 */
export function useConnectionNotice(view: ConnectionView) {
  const everReady = useRef(false)
  const raised = useRef(false)
  const { phase, provider } = view

  useEffect(() => {
    if (phase === 'ready') {
      everReady.current = true
      if (raised.current) {
        raised.current = false
        notify.upsert(CONNECTION_ID, {
          kind: 'connection',
          status: 'success',
          title: 'Back online',
          detail: `Connected to ${host(provider)}.`
        })
      }
      return
    }

    if (phase === 'connecting' && raised.current) {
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
        raised.current = true
        notify.upsert(CONNECTION_ID, {
          kind: 'connection',
          status: 'error',
          title: "Can't reach Kusama",
          detail: `${host(provider)} is not responding. Retrying automatically.`
        })
      }
      if (everReady.current) {
        raise()
        return
      }
      const timer = setTimeout(raise, GRACE_MS)
      return () => clearTimeout(timer)
    }
  }, [phase, provider])
}
