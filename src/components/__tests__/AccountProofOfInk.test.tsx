import { fireEvent, render, screen } from '@testing-library/react'
import { AccountProofOfInk } from '@/components/AccountProofOfInk'
import { imageUrls } from '@/helpers/ipfs'
import { useProofOfInkSource } from '@/hooks/useProofOfInkSource'

jest.mock('../../hooks/useProofOfInkSource', () => ({ useProofOfInkSource: jest.fn() }))
jest.mock('../../pages/explore/components/Identicon', () => ({
  Identicon: ({ value }: { value: string }) => <span>Identicon for {value}</span>
}))

const accountId = 'DStNJBURehW6icaAxJRehbGQpJW2xqob4UKa778HN3uvxNX'
const source = { folderHash: 'QmGallery', gateway: 'https://example.org' }

beforeEach(() => {
  ;(useProofOfInkSource as jest.Mock).mockReturnValue({ data: source, isLoading: false, error: null })
})

it('uses the gallery image URL and exposes the loaded image', () => {
  render(<AccountProofOfInk accountId={accountId} />)
  const image = screen.getByAltText(`Proof-of-Ink for ${accountId}`)
  expect(image).toHaveAttribute('src', imageUrls({ ...source, member: accountId })[0])
  expect(screen.getByRole('status')).toHaveTextContent('Loading Proof-of-Ink')
  fireEvent.load(image)
  expect(image).toBeVisible()
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Open Proof-of-Ink image' })).toHaveAttribute(
    'href', image.getAttribute('src')
  )
})

it('shows a useful fallback for a missing image rather than a broken image', () => {
  render(<AccountProofOfInk accountId={accountId} />)
  fireEvent.error(screen.getByAltText(`Proof-of-Ink for ${accountId}`))
  expect(screen.getByText('Proof-of-Ink unavailable for this account.')).toBeInTheDocument()
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})

it('falls back to the Pinata folder when the Bulletin Chain copy fails', () => {
  const bulletin = { gateway: 'https://bulletin.example.org', images: { [accountId]: 'bafk2bzaceimage' } }
  ;(useProofOfInkSource as jest.Mock).mockReturnValue({ data: { ...source, bulletin }, isLoading: false, error: null })
  render(<AccountProofOfInk accountId={accountId} />)
  const image = screen.getByAltText(`Proof-of-Ink for ${accountId}`)
  expect(image).toHaveAttribute('src', 'https://bulletin.example.org/ipfs/bafk2bzaceimage')
  fireEvent.error(image)
  expect(image).toHaveAttribute('src', `https://example.org/ipfs/QmGallery/${accountId}.jpg`)
  fireEvent.error(image)
  expect(screen.getByText('Proof-of-Ink unavailable for this account.')).toBeInTheDocument()
})

it('does not request an invalid image when the gallery is unconfigured', () => {
  ;(useProofOfInkSource as jest.Mock).mockReturnValue({ data: null, isLoading: false, error: null })
  render(<AccountProofOfInk accountId={accountId} />)
  expect(screen.getByText('Proof-of-Ink unavailable for this account.')).toBeInTheDocument()
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
})

it('replaces a failed image when selecting another account', () => {
  const view = render(<AccountProofOfInk accountId={accountId} />)
  fireEvent.error(screen.getByAltText(`Proof-of-Ink for ${accountId}`))
  view.rerender(<AccountProofOfInk accountId="AnotherAccount" />)
  const image = screen.getByAltText('Proof-of-Ink for AnotherAccount')
  fireEvent.load(image)
  expect(image).toBeVisible()
  expect(screen.queryByText('Proof-of-Ink unavailable for this account.')).not.toBeInTheDocument()
})

it('falls back to the account identicon for a missing thumbnail', () => {
  render(<AccountProofOfInk accountId={accountId} thumbnail />)
  const image = screen.getByAltText(`Proof-of-Ink for ${accountId}`)
  expect(image).toHaveAttribute('loading', 'lazy')
  fireEvent.error(image)
  expect(screen.getByText(`Identicon for ${accountId}`)).toBeInTheDocument()
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
})
