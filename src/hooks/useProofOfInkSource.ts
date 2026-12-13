import { useChainQuery } from '@/chain/hooks'
import { fastestGateway, getLatestPinnedHash } from '@/helpers/ipfs'

type ProofOfInkSource = { folderHash: string; gateway: string } | null
let source: Promise<ProofOfInkSource> | undefined

async function loadSource(): Promise<ProofOfInkSource> {
  const folderHash = await getLatestPinnedHash()
  if (!folderHash) return null
  const gateway = (await fastestGateway(folderHash)) || process.env.REACT_APP_PINATA_GATEWAY
  return gateway ? { folderHash, gateway } : null
}

export function useProofOfInkSource() {
  return useChainQuery(() => (source ??= loadSource().then(
    (result) => {
      if (!result) source = undefined
      return result
    },
    (error: unknown) => {
      source = undefined
      throw error
    }
  )), [])
}
