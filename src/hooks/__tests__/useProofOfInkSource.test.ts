import { act, renderHook, waitFor } from '@testing-library/react'
import type { useProofOfInkSource as useSourceHook } from '../useProofOfInkSource'
import { useChainQuery } from '@/chain/hooks'

const folderHash = 'QmVCXLHShP6NURcHTmHyhvELy2qvWcEjqmMoFMSdHwsg7Y'
const gateway = process.env.REACT_APP_PINATA_GATEWAY || 'https://gateway.pinata.cloud'
const originalFetch = global.fetch
let useProofOfInkSource: typeof useSourceHook
let getLatestPinnedHash: jest.SpyInstance

// Static imports would share the source cache; isolate it while retaining React's hook instance.
jest.doMock('../../chain/hooks', () => ({ useChainQuery }))

beforeEach(async () => {
  global.fetch = jest.fn()
  await jest.isolateModulesAsync(async () => {
    const ipfs = await import('../../helpers/ipfs')
    getLatestPinnedHash = jest.spyOn(ipfs, 'getLatestPinnedHash')
    useProofOfInkSource = (await import('../useProofOfInkSource')).useProofOfInkSource
  })
})

afterEach(() => {
  global.fetch = originalFetch
  jest.restoreAllMocks()
})

it.each(['reopen', 'refetch'])('retries a failed manifest request on %s', async (retry) => {
  jest.mocked(fetch)
    .mockRejectedValueOnce(new TypeError('Offline'))
    .mockResolvedValueOnce({ ok: true, json: async () => ({ folderHash }) } as Response)
    .mockResolvedValueOnce({ ok: true } as Response)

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
  expect(fetch).toHaveBeenCalledTimes(3)
})

it('retries a rejected source load instead of caching the rejection', async () => {
  const error = new Error('Source lookup failed')
  getLatestPinnedHash.mockRejectedValueOnce(error).mockResolvedValueOnce(folderHash)
  jest.mocked(fetch).mockResolvedValue({ ok: true } as Response)

  const { result } = renderHook(() => useProofOfInkSource())
  await waitFor(() => expect(result.current.error).toBe(error))
  act(() => result.current.refetch())

  await waitFor(() => expect(result.current.data).toEqual({ folderHash, gateway }))
  expect(result.current.error).toBeNull()
  expect(getLatestPinnedHash).toHaveBeenCalledTimes(2)
})

it('shares in-flight requests and retains successful sources', async () => {
  const manifest = Promise.withResolvers<Response>()
  jest.mocked(fetch)
    .mockReturnValueOnce(manifest.promise)
    .mockResolvedValueOnce({ ok: true } as Response)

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
  expect(fetch).toHaveBeenCalledTimes(2)
})
