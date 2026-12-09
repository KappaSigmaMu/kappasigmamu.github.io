import { act, renderHook, waitFor } from '@testing-library/react'
import type { useProofOfInkSource as useSourceHook } from '../useProofOfInkSource'
import { useChainQuery } from '@/chain/hooks'

const folderHash = 'QmVCXLHShP6NURcHTmHyhvELy2qvWcEjqmMoFMSdHwsg7Y'
const gateway = 'https://images.example.org'
const originalGateway = process.env.REACT_APP_PINATA_GATEWAY
const originalFetch = global.fetch
let useProofOfInkSource: typeof useSourceHook
let getLatestPinnedHash: jest.SpyInstance
let fastestGateway: jest.SpyInstance
let getBulletinImages: jest.SpyInstance

// Static imports would share the source cache; isolate it while retaining React's hook instance.
jest.doMock('../../chain/hooks', () => ({ useChainQuery }))

beforeEach(async () => {
  process.env.REACT_APP_PINATA_GATEWAY = gateway
  global.fetch = jest.fn()
  await jest.isolateModulesAsync(async () => {
    const ipfs = await import('../../helpers/ipfs')
    getLatestPinnedHash = jest.spyOn(ipfs, 'getLatestPinnedHash')
    fastestGateway = jest.spyOn(ipfs, 'fastestGateway')
    getBulletinImages = jest.spyOn(ipfs, 'getBulletinImages').mockResolvedValue(undefined)
    useProofOfInkSource = (await import('../useProofOfInkSource')).useProofOfInkSource
  })
})

afterEach(() => {
  if (originalGateway === undefined) delete process.env.REACT_APP_PINATA_GATEWAY
  else process.env.REACT_APP_PINATA_GATEWAY = originalGateway
  global.fetch = originalFetch
  jest.restoreAllMocks()
})

it.each(['reopen', 'refetch'])('retries a failed manifest request on %s', async (retry) => {
  jest.mocked(fetch)
    .mockRejectedValueOnce(new TypeError('Offline'))
    .mockResolvedValueOnce({ ok: true, json: async () => ({ folderHash }) } as Response)

  let view = renderHook(() => useProofOfInkSource())
  await waitFor(() => expect(view.result.current.data).toBeNull())
  expect(fetch).toHaveBeenCalledTimes(1)

  if (retry === 'reopen') {
    view.unmount()
    view = renderHook(() => useProofOfInkSource())
  } else {
    act(() => view.result.current.refetch())
  }

  await waitFor(() => expect(view.result.current.data).toEqual({ folderHash, gateway }))
  expect(view.result.current.error).toBeNull()
  expect(getLatestPinnedHash).toHaveBeenCalledTimes(2)
  expect(fetch).toHaveBeenNthCalledWith(2, `${process.env.PUBLIC_URL || ''}/poi.json`, {
    cache: 'no-cache',
    signal: expect.any(AbortSignal)
  })
  expect(fetch).toHaveBeenCalledTimes(2)
})

it('retries a rejected source load instead of caching the rejection', async () => {
  const error = new Error('Source lookup failed')
  getLatestPinnedHash.mockRejectedValueOnce(error).mockResolvedValueOnce(folderHash)

  const { result } = renderHook(() => useProofOfInkSource())
  await waitFor(() => expect(result.current.error).toBe(error))
  act(() => result.current.refetch())

  await waitFor(() => expect(result.current.data).toEqual({ folderHash, gateway }))
  expect(result.current.error).toBeNull()
  expect(getLatestPinnedHash).toHaveBeenCalledTimes(2)
})

it('shares in-flight requests and retains successful sources', async () => {
  const manifest = Promise.withResolvers<Response>()
  jest.mocked(fetch).mockReturnValueOnce(manifest.promise)

  const first = renderHook(() => useProofOfInkSource())
  const second = renderHook(() => useProofOfInkSource())
  expect(fetch).toHaveBeenCalledTimes(1)

  await act(async () => {
    manifest.resolve({ ok: true, json: async () => ({ folderHash }) } as Response)
  })
  await waitFor(() => {
    expect(first.result.current.data).toEqual({ folderHash, gateway })
    expect(second.result.current.data).toEqual({ folderHash, gateway })
  })

  act(() => first.result.current.refetch())
  const reopened = renderHook(() => useProofOfInkSource())
  await waitFor(() => {
    expect(first.result.current.isLoading).toBe(false)
    expect(reopened.result.current.data).toEqual({ folderHash, gateway })
  })
  expect(getLatestPinnedHash).toHaveBeenCalledTimes(1)
  expect(fetch).toHaveBeenCalledTimes(1)
})

it('shares gallery discovery across thumbnails and uses the image gateway without directory probing', async () => {
  getLatestPinnedHash.mockResolvedValue(folderHash)
  fastestGateway.mockRejectedValue(new Error('Directory listing denied'))

  const { result } = renderHook(() => [useProofOfInkSource(), useProofOfInkSource()])
  await waitFor(() => expect(result.current.every((source) => !source.isLoading)).toBe(true))
  for (const source of result.current) {
    expect(source.data).toEqual({ folderHash, gateway })
    expect(source.error).toBeNull()
  }
  expect(getLatestPinnedHash).toHaveBeenCalledTimes(1)
  expect(fastestGateway).not.toHaveBeenCalled()
})

it('discovers a gateway when no image gateway is configured', async () => {
  delete process.env.REACT_APP_PINATA_GATEWAY
  jest.mocked(fetch)
    .mockResolvedValueOnce({ ok: true, json: async () => ({ folderHash }) } as Response)
    .mockResolvedValueOnce({ ok: true } as Response)

  const { result } = renderHook(() => useProofOfInkSource())
  await waitFor(() => expect(result.current.data).toEqual({
    folderHash,
    gateway: 'https://gateway.pinata.cloud'
  }))
  expect(result.current.error).toBeNull()
  expect(getLatestPinnedHash).toHaveBeenCalledTimes(1)
  expect(fastestGateway).toHaveBeenCalledWith(folderHash)
  expect(fetch).toHaveBeenNthCalledWith(1, `${process.env.PUBLIC_URL || ''}/poi.json`, {
    cache: 'no-cache',
    signal: expect.any(AbortSignal)
  })
  expect(fetch).toHaveBeenNthCalledWith(2, `https://gateway.pinata.cloud/ipfs/${folderHash}/`, {
    method: 'HEAD',
    signal: expect.any(AbortSignal)
  })
  expect(fetch).toHaveBeenCalledTimes(2)
})

it('serves the Bulletin Chain copy when the Pinata folder is unavailable', async () => {
  const bulletin = { gateway: 'https://bulletin.example.org', images: { member: 'bafk2bzaceimage' } }
  getLatestPinnedHash.mockResolvedValue('')
  getBulletinImages.mockResolvedValue(bulletin)

  const { result } = renderHook(() => useProofOfInkSource())
  await waitFor(() => expect(result.current.data).toEqual({ folderHash: '', gateway: '', bulletin }))
  expect(fastestGateway).not.toHaveBeenCalled()
})
