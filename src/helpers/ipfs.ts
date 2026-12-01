const isFolderHash = (value: unknown): value is string =>
  typeof value === 'string' && /^(Qm[1-9A-HJ-NP-Za-km-z]{44}|bafy[a-z2-7]{55})$/.test(value)

async function getLatestPinnedHash(): Promise<string> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10_000)
  try {
    const response = await fetch(`${process.env.PUBLIC_URL || ''}/poi.json`, {
      cache: 'no-cache',
      signal: controller.signal
    })
    if (!response.ok) return ''
    const data = await response.json()
    return isFolderHash(data?.folderHash) ? data.folderHash : ''
  } catch {
    return ''
  } finally {
    clearTimeout(timeout)
  }
}

async function fastestGateway(folderHash: string): Promise<string> {
  if (!isFolderHash(folderHash)) return ''
  const gateway = process.env.REACT_APP_PINATA_GATEWAY || 'https://gateway.pinata.cloud'
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10_000)
  try {
    const response = await fetch(`${gateway}/ipfs/${folderHash}/`, {
      method: 'HEAD',
      signal: controller.signal
    })
    return response.ok ? gateway : ''
  } catch {
    return ''
  } finally {
    clearTimeout(timeout)
  }
}

const imageUrl = ({ gateway, folderHash, member }: { gateway: string; folderHash: string; member: string }) => {
  const ipfsGateway = gateway || process.env.REACT_APP_PINATA_GATEWAY || 'https://gateway.pinata.cloud'
  return `${ipfsGateway}/ipfs/${folderHash}/${member}.jpg`
}

export { getLatestPinnedHash, fastestGateway, imageUrl }
