type BulletinImages = { gateway: string; images: Record<string, string> }
type ProofOfInkSource = { folderHash: string; gateway: string; bulletin?: BulletinImages }

const isFolderHash = (value: unknown): value is string =>
  typeof value === 'string' && /^(Qm[1-9A-HJ-NP-Za-km-z]{44}|bafy[a-z2-7]{55})$/.test(value)

async function request<T>(url: string, init: RequestInit, read: (response: Response) => T | Promise<T>) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10_000)
  try {
    const response = await fetch(url, { ...init, signal: controller.signal })
    return response.ok ? await read(response) : undefined
  } catch {
    return undefined
  } finally {
    clearTimeout(timeout)
  }
}

const readManifest = (name: string) =>
  request(`${process.env.PUBLIC_URL || ''}/${name}`, { cache: 'no-cache' }, (response) => response.json())

const isReachable = async (url: string) => (await request(url, { method: 'HEAD' }, () => true)) === true

async function getLatestPinnedHash(): Promise<string> {
  const data = await readManifest('poi.json')
  return isFolderHash(data?.folderHash) ? data.folderHash : ''
}

async function fastestGateway(folderHash: string): Promise<string> {
  if (!isFolderHash(folderHash)) return ''
  const gateway = process.env.REACT_APP_PINATA_GATEWAY || 'https://gateway.pinata.cloud'
  return (await isReachable(`${gateway}/ipfs/${folderHash}/`)) ? gateway : ''
}

// The Bulletin Chain copy lives on a testnet: use it only while its gateway serves an image.
async function getBulletinImages(): Promise<BulletinImages | undefined> {
  const { gateway, images } = (await readManifest('poi-bulletin.json')) ?? {}
  const cid = Object.values(images ?? {})[0]
  if (typeof gateway !== 'string' || typeof cid !== 'string') return undefined
  return (await isReachable(`${gateway}/ipfs/${cid}`)) ? { gateway, images } : undefined
}

// In order of preference: a failed image falls back to the next URL.
const imageUrls = ({ gateway, folderHash, bulletin, member }: ProofOfInkSource & { member: string }): string[] => {
  const urls: string[] = []
  if (bulletin?.images[member]) urls.push(`${bulletin.gateway}/ipfs/${bulletin.images[member]}`)
  if (gateway && folderHash) urls.push(`${gateway}/ipfs/${folderHash}/${member}.jpg`)
  return urls
}

export type { ProofOfInkSource }
export { getLatestPinnedHash, fastestGateway, getBulletinImages, imageUrls }
