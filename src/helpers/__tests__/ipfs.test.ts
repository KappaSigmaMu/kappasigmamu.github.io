import { fastestGateway, getLatestPinnedHash, imageUrl } from '../ipfs'

const cid = 'QmVCXLHShP6NURcHTmHyhvELy2qvWcEjqmMoFMSdHwsg7Y'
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

it('keeps member image URLs compatible with the offcanvas', () => {
  expect(imageUrl({ gateway: 'https://dweb.link', folderHash: cid, member: 'member-address' }))
    .toBe(`https://dweb.link/ipfs/${cid}/member-address.jpg`)
})
