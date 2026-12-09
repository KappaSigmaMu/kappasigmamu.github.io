import { fastestGateway, getBulletinImages, getLatestPinnedHash, imageUrls } from '../ipfs'

const cid = 'QmVCXLHShP6NURcHTmHyhvELy2qvWcEjqmMoFMSdHwsg7Y'
const bulletin = { gateway: 'https://bulletin.example.org', images: { 'member-address': 'bafk2bzaceimage' } }
const originalFetch = global.fetch

beforeEach(() => {
  global.fetch = jest.fn()
})

afterEach(() => {
  global.fetch = originalFetch
  jest.useRealTimers()
})

it('reads the public manifest without authenticating to Pinata', async () => {
  jest.mocked(fetch).mockResolvedValue({ ok: true, json: async () => ({ folderHash: cid }) } as Response)
  await expect(getLatestPinnedHash()).resolves.toBe(cid)
  expect(fetch).toHaveBeenCalledWith('/poi.json', {
    cache: 'no-cache',
    signal: expect.any(AbortSignal)
  })
  expect(fetch).toHaveBeenCalledTimes(1)
})

it.each([null, {}, { folderHash: '' }, { folderHash: '../private' }, { folderHash: 123 }])(
  'rejects an unusable public manifest: %j', async (data) => {
    jest.mocked(fetch).mockResolvedValue({ ok: true, json: async () => data } as Response)
    await expect(getLatestPinnedHash()).resolves.toBe('')
  }
)

it('handles a missing or malformed manifest', async () => {
  jest.mocked(fetch).mockResolvedValueOnce({ ok: false } as Response)
  await expect(getLatestPinnedHash()).resolves.toBe('')
  jest.mocked(fetch).mockResolvedValueOnce({
    ok: true,
    json: async () => { throw new SyntaxError('HTML response') }
  } as unknown as Response)
  await expect(getLatestPinnedHash()).resolves.toBe('')
  jest.mocked(fetch).mockRejectedValueOnce(new TypeError('Offline'))
  await expect(getLatestPinnedHash()).resolves.toBe('')
})

it('reports an unavailable gateway without leaving a pending request', async () => {
  jest.mocked(fetch).mockRejectedValueOnce(new TypeError('Unavailable'))
  await expect(fastestGateway(cid)).resolves.toBe('')
})

it('reports unavailable gateways and never probes an empty folder', async () => {
  await expect(fastestGateway('')).resolves.toBe('')
  expect(fetch).not.toHaveBeenCalled()
  jest.mocked(fetch).mockResolvedValue({ ok: false } as Response)
  await expect(fastestGateway(cid)).resolves.toBe('')
})

it.each([getLatestPinnedHash, () => fastestGateway(cid)])('bounds a stalled request', async (request) => {
  jest.useFakeTimers()
  jest.mocked(fetch).mockImplementation((_input, options) => {
    const { promise, reject } = Promise.withResolvers<Response>()
    options?.signal?.addEventListener('abort', () => reject(new Error('Aborted')))
    return promise
  })
  const result = request()
  await jest.advanceTimersByTimeAsync(10_000)
  await expect(result).resolves.toBe('')
})

it('offers the Bulletin Chain copy first and the Pinata folder as its fallback', () => {
  const pinata = { gateway: 'https://dweb.link', folderHash: cid }
  expect(imageUrls({ ...pinata, bulletin, member: 'member-address' })).toEqual([
    'https://bulletin.example.org/ipfs/bafk2bzaceimage',
    `https://dweb.link/ipfs/${cid}/member-address.jpg`
  ])
  expect(imageUrls({ ...pinata, bulletin, member: 'other' })).toEqual([`https://dweb.link/ipfs/${cid}/other.jpg`])
  expect(imageUrls({ gateway: '', folderHash: cid, bulletin, member: 'other' })).toEqual([])
})

it('uses the Bulletin Chain copy only while its gateway serves an image', async () => {
  jest.mocked(fetch)
    .mockResolvedValueOnce({ ok: true, json: async () => ({ network: 'paseo', ...bulletin }) } as Response)
    .mockResolvedValueOnce({ ok: true } as Response)
  await expect(getBulletinImages()).resolves.toEqual(bulletin)
  expect(fetch).toHaveBeenNthCalledWith(1, '/poi-bulletin.json', {
    cache: 'no-cache',
    signal: expect.any(AbortSignal)
  })
  expect(fetch).toHaveBeenNthCalledWith(2, 'https://bulletin.example.org/ipfs/bafk2bzaceimage', {
    method: 'HEAD',
    signal: expect.any(AbortSignal)
  })

  jest.mocked(fetch)
    .mockResolvedValueOnce({ ok: true, json: async () => bulletin } as Response)
    .mockResolvedValueOnce({ ok: false } as Response)
  await expect(getBulletinImages()).resolves.toBeUndefined()
})

it.each([null, {}, { gateway: bulletin.gateway, images: {} }, { images: bulletin.images }])(
  'ignores a Bulletin manifest without a gateway or images: %j', async (data) => {
    jest.mocked(fetch).mockResolvedValue({ ok: true, json: async () => data } as Response)
    await expect(getBulletinImages()).resolves.toBeUndefined()
    expect(fetch).toHaveBeenCalledTimes(1)
  }
)
