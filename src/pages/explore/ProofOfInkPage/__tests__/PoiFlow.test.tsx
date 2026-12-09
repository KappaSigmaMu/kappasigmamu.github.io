import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ThemeProvider } from 'styled-components'
import { GalleryPage } from '../GalleryPage'
import { SubmitPage } from '../SubmitPage'
import { Theme } from '@/styles/Theme'

const cid = 'QmVCXLHShP6NURcHTmHyhvELy2qvWcEjqmMoFMSdHwsg7Y'
const originalFetch = global.fetch
const mockSociety = {
  memberEntries: { data: [{ accountId: 'founder' }, { accountId: 'member' }], error: null, refetch: jest.fn() },
  suspendedMembers: { data: [] as string[], error: null, refetch: jest.fn() },
  info: { data: { founder: 'founder' }, error: null, refetch: jest.fn() }
}

jest.mock('@/chain/society/SocietyContext', () => ({ useSociety: () => mockSociety }))
jest.mock('@/components/AccountIdentity', () => ({
  AccountIdentity: ({ accountId }: { accountId: string }) => <span>{accountId}</span>
}))
jest.mock('@/pages/explore/components/Identicon', () => ({ Identicon: () => null }))

function renderPage(page: React.ReactNode) {
  return render(<MemoryRouter><ThemeProvider theme={Theme}>{page}</ThemeProvider></MemoryRouter>)
}

beforeEach(() => {
  global.fetch = jest.fn().mockImplementation(async (input) => input === '/poi.json'
    ? { ok: true, json: async () => ({ folderHash: cid }) }
    : { ok: true })
})

afterEach(() => {
  global.fetch = originalFetch
  jest.useRealTimers()
  mockSociety.suspendedMembers.data = []
})

it('shows a disabled upload with manual submission guidance and no file collection', () => {
  const { container } = renderPage(<SubmitPage />)
  const upload = screen.getByRole('button', { name: 'Upload Proof-of-Ink' })
  expect(upload).toBeDisabled()
  fireEvent.click(upload)
  expect(screen.getByText('Website uploads are coming soon')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Cyborg Guide' })).toHaveAttribute('href', '/guide')
  expect(container.querySelector('input[type="file"]')).toBeNull()
  expect(fetch).not.toHaveBeenCalled()
})

it('loads member photos through the public manifest, excluding the founder', async () => {
  const { container } = renderPage(<GalleryPage />)
  expect(await screen.findByText('member')).toBeInTheDocument()
  expect(container.querySelector('img'))
    .toHaveAttribute('src', `https://gateway.pinata.cloud/ipfs/${cid}/member.jpg`)
  expect(screen.queryByText('founder')).not.toBeInTheDocument()
})

it('lists suspended members under their own heading, after the members', async () => {
  mockSociety.suspendedMembers.data = ['suspended']
  const { container } = renderPage(<GalleryPage />)
  const heading = await screen.findByRole('heading', { name: 'Suspended members' })
  const [member, suspended] = container.querySelectorAll('img')
  expect(member).toHaveAttribute('alt', 'Proof of ink for member')
  expect(suspended).toHaveAttribute('src', `https://gateway.pinata.cloud/ipfs/${cid}/suspended.jpg`)
  expect(heading.compareDocumentPosition(member)).toBe(Node.DOCUMENT_POSITION_PRECEDING)
  expect(heading.compareDocumentPosition(suspended)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
})

it('retries a missing manifest instead of leaving a permanent spinner', async () => {
  jest.mocked(fetch).mockResolvedValueOnce({ ok: false } as Response)
  renderPage(<GalleryPage />)
  expect(await screen.findByRole('alert')).toHaveTextContent('temporarily unavailable')
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Retry gallery' }))
  expect(await screen.findByText('member')).toBeInTheDocument()
})

it('shows an error when the CID is unpinned or every gateway fails', async () => {
  jest.mocked(fetch).mockImplementation(async (input) => (input === '/poi.json'
    ? { ok: true, json: async () => ({ folderHash: cid }) }
    : { ok: false }) as Response)
  renderPage(<GalleryPage />)
  expect(await screen.findByRole('alert')).toHaveTextContent('Your membership is not affected')
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})

const bulletin = { gateway: 'https://bulletin.example.org', images: { member: 'bafk2bzaceimage' } }
const bulletinImage = 'https://bulletin.example.org/ipfs/bafk2bzaceimage'
const mockBulletin = ({ pinataUp }: { pinataUp: boolean }) => jest.mocked(fetch).mockImplementation(async (input) => ({
  ok: pinataUp || !String(input).startsWith('https://gateway.pinata.cloud'),
  json: async () => (input === '/poi.json' ? { folderHash: cid } : bulletin)
}) as Response)

it('includes former members without duplicating current members, suspended members or the founder', async () => {
  mockSociety.suspendedMembers.data = ['suspended']
  const manifest = {
    gateway: bulletin.gateway,
    images: { ...bulletin.images, founder: 'founder-cid', suspended: 'suspended-cid', former: 'former-cid' }
  }
  jest.mocked(fetch).mockImplementation(async (input) => ({
    ok: true,
    json: async () => input === '/poi.json' ? { folderHash: cid } : manifest
  }) as Response)
  const { container } = renderPage(<GalleryPage />)
  const heading = await screen.findByRole('heading', { name: 'Former members' })
  const images = [...container.querySelectorAll('img')]
  expect(images.map((image) => image.alt)).toEqual([
    'Proof of ink for member', 'Proof of ink for suspended', 'Proof of ink for former'
  ])
  expect(images[2]).toHaveAttribute('src', `${bulletin.gateway}/ipfs/former-cid`)
  expect(heading.compareDocumentPosition(images[2])).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
})

it('prefers the Bulletin Chain copy and falls back to the Pinata folder for a failed image', async () => {
  mockBulletin({ pinataUp: true })
  const { container } = renderPage(<GalleryPage />)
  await screen.findByText('member')
  const image = container.querySelector('img')!
  expect(image).toHaveAttribute('src', bulletinImage)
  fireEvent.error(image)
  expect(image).toHaveAttribute('src', `https://gateway.pinata.cloud/ipfs/${cid}/member.jpg`)
  fireEvent.load(image)
  expect(image).toBeVisible()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

it('falls back to the Pinata folder when a Bulletin Chain image stalls', async () => {
  jest.useFakeTimers()
  mockBulletin({ pinataUp: true })
  const { container } = renderPage(<GalleryPage />)
  await screen.findByText('member')
  act(() => jest.advanceTimersByTime(10_000))
  expect(container.querySelector('img')).toHaveAttribute('src', `https://gateway.pinata.cloud/ipfs/${cid}/member.jpg`)
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

it('keeps the gallery up from the Bulletin Chain copy when the Pinata gateway is down', async () => {
  mockBulletin({ pinataUp: false })
  const { container } = renderPage(<GalleryPage />)
  await screen.findByText('member')
  expect(container.querySelector('img')).toHaveAttribute('src', bulletinImage)
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

it.each([429, 503, 200])('retries a failed JPEG after a successful folder probe (status %s)', async (status) => {
  const { container } = renderPage(<GalleryPage />)
  await screen.findByText('member')
  jest.mocked(fetch).mockResolvedValueOnce({ status } as Response)
  fireEvent.error(container.querySelector('img')!)
  expect(await screen.findByRole('alert')).toHaveTextContent('temporarily unavailable')
  expect(screen.queryByText('Missing Proof-of-Ink')).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Retry gallery' }))
  await screen.findByText('member')
  const image = container.querySelector('img')!
  fireEvent.load(image)
  expect(image).toBeVisible()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})

it('shows missing only for a confirmed absent photo', async () => {
  const { container } = renderPage(<GalleryPage />)
  await screen.findByText('member')
  jest.mocked(fetch).mockResolvedValueOnce({ status: 404 } as Response)
  fireEvent.error(container.querySelector('img')!)
  expect(await screen.findByText('Missing Proof-of-Ink')).toBeVisible()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})

it('shows unavailable instead of missing when the image status request fails', async () => {
  const { container } = renderPage(<GalleryPage />)
  await screen.findByText('member')
  jest.mocked(fetch).mockRejectedValueOnce(new TypeError('Network error'))
  fireEvent.error(container.querySelector('img')!)
  expect(await screen.findByRole('alert')).toHaveTextContent('temporarily unavailable')
  expect(screen.queryByText('Missing Proof-of-Ink')).not.toBeInTheDocument()
})

it('shows unavailable instead of missing when an image times out', async () => {
  jest.useFakeTimers()
  renderPage(<GalleryPage />)
  await screen.findByText('member')
  act(() => jest.advanceTimersByTime(10_000))
  expect(screen.getByRole('alert')).toHaveTextContent('temporarily unavailable')
  expect(screen.queryByText('Missing Proof-of-Ink')).not.toBeInTheDocument()
})

