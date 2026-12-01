import { renderHook, waitFor } from '@testing-library/react'
import { fastestGateway, getLatestPinnedHash } from '@/helpers/ipfs'
import { useProofOfInkSource } from '@/hooks/useProofOfInkSource'

jest.mock('../../helpers/ipfs', () => ({ fastestGateway: jest.fn(), getLatestPinnedHash: jest.fn() }))

it('shares gallery discovery across thumbnails and uses the image gateway without directory probing', async () => {
  const previousGateway = process.env.REACT_APP_PINATA_GATEWAY
  process.env.REACT_APP_PINATA_GATEWAY = 'https://images.example.org'
  ;(getLatestPinnedHash as jest.Mock).mockResolvedValue('QmGallery')
  ;(fastestGateway as jest.Mock).mockRejectedValue(new Error('Directory listing denied'))
  try {
    const { result } = renderHook(() => [useProofOfInkSource(), useProofOfInkSource()])
    await waitFor(() => expect(result.current.every((source) => !source.isLoading)).toBe(true))
    for (const source of result.current) {
      expect(source.data).toEqual({ folderHash: 'QmGallery', gateway: 'https://images.example.org' })
      expect(source.error).toBeNull()
    }
    expect(getLatestPinnedHash).toHaveBeenCalledTimes(1)
    expect(fastestGateway).not.toHaveBeenCalled()
  } finally {
    if (previousGateway === undefined) delete process.env.REACT_APP_PINATA_GATEWAY
    else process.env.REACT_APP_PINATA_GATEWAY = previousGateway
  }
})
