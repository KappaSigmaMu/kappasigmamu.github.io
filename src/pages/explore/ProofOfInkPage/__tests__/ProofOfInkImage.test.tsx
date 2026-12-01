import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { ProofOfInkImage } from '../components/ProofOfInkImage'
import { Theme } from '@/styles/Theme'

const originalFetch = global.fetch

jest.mock('@/components/AccountIdentity', () => ({ AccountIdentity: () => <>Member</> }))
jest.mock('@/pages/explore/components/Identicon', () => ({ Identicon: () => null }))
jest.mock('@/helpers/ipfs', () => ({
  imageUrl: () => '/tattoo.jpg'
}))

const renderImage = () => render(
  <ThemeProvider theme={Theme}>
    <ProofOfInkImage gateway="gateway" folderHash="folder" member="member" onUnavailable={jest.fn()} />
  </ThemeProvider>
)

describe('ProofOfInkImage', () => {
  afterEach(() => {
    global.fetch = originalFetch
  })

  it('opens a loaded tattoo from a button and offers an explicit close control', async () => {
    renderImage()
    const open = await screen.findByRole('button', { name: 'View proof of ink for member' })
    expect(open).toBeDisabled()
    fireEvent.load(screen.getByAltText('Proof of ink for member'))
    expect(open).toBeEnabled()
    fireEvent.click(open)
    const dialog = await screen.findByRole('dialog', { name: 'Proof of ink' })
    expect(dialog).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('shows a confirmed missing tattoo without opening a broken image', async () => {
    global.fetch = jest.fn().mockResolvedValue({ status: 404 })
    renderImage()
    const open = await screen.findByRole('button', { name: 'View proof of ink for member' })
    fireEvent.error(screen.getByAltText('Proof of ink for member'))
    expect(await screen.findByText('Missing Proof-of-Ink')).toBeVisible()
    expect(open).toBeDisabled()
    fireEvent.click(open)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
