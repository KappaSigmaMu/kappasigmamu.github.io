export type MemberState = 'founder' | 'head' | 'active' | 'suspended' | 'former'

/** How a node's parent Head is proven: legible on the tattoo, on-chain headBefore only, or by intake round. */
export type LinkSource = 'genesis' | 'ink' | 'chain' | 'round'

export type TattooStyle =
  | 'index_text'
  | 'radial_barcode'
  | 'dot_binary'
  | 'hex_hash'
  | 'qr_code'
  | 'canary_only'
  | 'unknown'

export type PoiChainNode = {
  id: string
  short: string
  index: string | null
  name: string | null
  state: MemberState
  isFounder: boolean
  isCurrentHead: boolean
  isSpine: boolean
  spineOrder: number | null
  wasHead: boolean
  hasPhoto: boolean
  cid: string | null
  date: string
  style: TattooStyle
  bodyRegion: string | null
  strikes: number
  rank: number
  parentId: string | null
  linkSource: LinkSource
  inkedCode: string | null
  expectedCode: string | null
  /** Block where the account first became a Society member (v1 or v2), the chain that block is on
   * (Society v2 moved to Asset Hub in 2025; block numbers are per chain), and that block's ISO timestamp. */
  joinedBlock: number
  joinedChain: 'relay' | 'assethub'
  joinedAt: string
  note: string
  summary: string
}

export type PoiChainStats = {
  total: number
  spineCount: number
  verifiedInk: number
  verifiedChain: number
  roundLinked: number
  states: Record<string, number>
}

export type PoiChainData = {
  founder: string
  currentHead: string
  gateway: string
  spine: string[]
  stats: PoiChainStats
  nodes: PoiChainNode[]
}

export type ChainViewMode = 'spine' | 'river' | 'archipelago'

export type StateFilter = 'all' | 'head' | 'active' | 'suspended' | 'former'

let cachedChain: Promise<PoiChainData> | null = null

export function loadPoiChain(): Promise<PoiChainData> {
  if (!cachedChain) {
    cachedChain = fetch(`${process.env.PUBLIC_URL || ''}/poi-chain.json`).then((response) => {
      if (!response.ok) throw new Error(`Failed to load Proof-of-Ink chain (${response.status})`)
      return response.json() as Promise<PoiChainData>
    })
  }
  return cachedChain
}

export function nodeImageUrl(node: PoiChainNode, gateway: string): string | null {
  if (!node.cid) return null
  return `${gateway.replace(/\/$/, '')}/ipfs/${node.cid}`
}

export function matchesStateFilter(node: PoiChainNode, filter: StateFilter): boolean {
  if (filter === 'all') return true
  if (filter === 'head') return node.isFounder || node.isCurrentHead || node.wasHead
  return node.state === filter
}

export const STATE_META: Record<MemberState, { label: string; color: string }> = {
  founder: { label: 'Founder', color: '#E6007A' },
  head: { label: 'Current Head', color: '#E6007A' },
  active: { label: 'Active', color: '#E2E8F0' },
  suspended: { label: 'Suspended', color: '#F59E0B' },
  former: { label: 'Former', color: '#64748B' }
}

/** `2020-09-10 · #3,984,000` (`· Asset Hub #…` for Asset Hub joins): when and where the account first joined. */
export function formatJoined(node: Pick<PoiChainNode, 'joinedAt' | 'joinedBlock' | 'joinedChain'>): string {
  const chain = node.joinedChain === 'assethub' ? 'Asset Hub ' : ''
  return `${node.joinedAt.slice(0, 10)} · ${chain}#${node.joinedBlock.toLocaleString('en-US')}`
}
