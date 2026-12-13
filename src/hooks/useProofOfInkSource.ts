import { useChainQuery } from '@/chain/hooks'
import { fastestGateway, getBulletinImages, getLatestPinnedHash, type ProofOfInkSource } from '@/helpers/ipfs'

let source: Promise<ProofOfInkSource | null> | undefined

async function pinataGateway(folderHash: string): Promise<string> {
  if (!folderHash) return ''
  return process.env.REACT_APP_PINATA_GATEWAY || fastestGateway(folderHash)
}

async function loadSource(): Promise<ProofOfInkSource | null> {
  const [pinata, bulletin] = await Promise.all([
    getLatestPinnedHash().then(async (folderHash) => ({ folderHash, gateway: await pinataGateway(folderHash) })),
    getBulletinImages()
  ])
  return pinata.gateway || bulletin ? { ...pinata, bulletin } : null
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
