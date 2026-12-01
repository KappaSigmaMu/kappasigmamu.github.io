import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ThemeProvider } from 'styled-components'
import { GalleryPage } from '../GalleryPage'
import { SubmitPage } from '../SubmitPage'
import { Theme } from '@/styles/Theme'

const cid = 'QmVCXLHShP6NURcHTmHyhvELy2qvWcEjqmMoFMSdHwsg7Y'
const originalFetch = global.fetch
const mockSociety = {
  memberEntries: { data: [{ accountId: 'founder' }, { accountId: 'member' }], error: null, refetch: jest.fn() },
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

