import type { ActivityEntry } from '@/notifications/store'

function normalizeTestId(str: string): string {
  return str
    .toLowerCase()
    .replace(/[.\s]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function walletTestId(walletTitle: string): string {
  const normalized = normalizeTestId(walletTitle).replace(/-js$/, '')
  return `wallet-${normalized}`
}

export function txTestId(entry: ActivityEntry): string {
  if (entry.status === 'pending') return entry.stage === 'signing' ? 'tx-signing' : 'tx-pending'
  return `tx-${entry.status}`
}
