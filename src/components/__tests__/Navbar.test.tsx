import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ThemeProvider } from 'styled-components'
import { Navbar } from '@/components/Navbar'
import { Theme } from '@/styles/Theme'

const mockSetActiveAccount = jest.fn()
let mockConnected = false
let mockDesktopChange: (event: { matches: boolean }) => void

jest.mock('../../account/AccountContext', () => ({
  useAccount: () => ({
    activeAccount: mockConnected ? { address: 'member', name: 'Member' } : undefined,
    setActiveAccount: mockSetActiveAccount
  })
}))

jest.mock('../SettingsDropdown', () => ({
  SettingsDropdown: ({ mobile = false }: { mobile?: boolean }) => (
    <button>{mobile ? 'Mobile settings' : 'Settings'}</button>
  )
}))

jest.mock('../SocialIcons', () => ({ SocialIcons: () => null }))
jest.mock('../SelectedAccount', () => ({ SelectedAccount: () => <>Member</> }))
jest.mock('../Wallets', () => {
  const { Modal } = jest.requireActual('react-bootstrap')
  return {
    Wallets: ({ show }: { show: boolean }) => (
      <Modal show={show} aria-label="Wallets" animation={false} enforceFocus={false} restoreFocus={false}>
        <button>Choose a wallet</button>
      </Modal>
    )
  }
})
jest.mock('../IndexSelectorModal', () => ({
  IndexSelectorModal: ({ show }: { show: boolean }) =>
    show ? <div data-test="index-selector-modal">Index modal</div> : null
}))

describe('Navbar', () => {
  beforeEach(() => {
    mockConnected = false
    window.matchMedia = jest.fn().mockImplementation(() => ({
      matches: false,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: (_: string, callback: typeof mockDesktopChange) => { mockDesktopChange = callback },
      removeEventListener: jest.fn()
    }))
  })

  const renderNavbar = (route = '/wiki') =>
    render(
      <MemoryRouter initialEntries={[route]}>
        <ThemeProvider theme={Theme}>
          <Navbar showAccount showBrandIcon showNavLinks />
        </ThemeProvider>
      </MemoryRouter>
    )

  it('renders the primary design routes with the existing wallet control', () => {
    renderNavbar()

    expect(screen.getAllByRole('link', { name: 'Home' })).toHaveLength(1)
    expect(screen.getAllByRole('link', { name: 'Explore' })).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/profile')
    expect(screen.getAllByRole('link', { name: 'Wiki' })[0]).toHaveAttribute('aria-current', 'page')
    expect(screen.getAllByRole('link', { name: 'Gilberto Gil Partnership' })).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Connect Wallet' })).toBeInTheDocument()
    expect(screen.queryByText('Log out')).not.toBeInTheDocument()
  })

  it('opens and closes the mobile drawer', async () => {
    const { container } = renderNavbar()
    const menuButton = container.querySelector<HTMLButtonElement>('[data-test="mobile-menu-open"]')

    expect(menuButton).not.toBeNull()
    fireEvent.click(menuButton!)
    expect(screen.getByLabelText('Mobile navigation')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Mobile settings' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape', keyCode: 27 })
    await waitFor(() => expect(screen.queryByLabelText('Mobile navigation')).not.toBeInTheDocument())
  })

  it('opens wallet selection after the drawer exits and keeps focus in the modal', async () => {
    renderNavbar()
    const menuButton = screen.getByRole('button', { name: 'Open navigation menu', hidden: true })
    menuButton.focus()
    fireEvent.click(menuButton)
    const drawer = screen.getByRole('dialog', { name: 'Mobile navigation' })
    await waitFor(() => expect(drawer).toHaveClass('show'))
    fireEvent.click(within(drawer).getByRole('button', { name: 'Connect Wallet' }))
    expect(screen.queryByRole('dialog', { name: 'Wallets' })).not.toBeInTheDocument()
    await waitFor(() => expect(screen.queryByLabelText('Mobile navigation')).not.toBeInTheDocument())
    const walletModal = await screen.findByRole('dialog', { name: 'Wallets' })
    await waitFor(() => expect(walletModal.contains(document.activeElement)).toBe(true))
  })

  it('opens wallet selection directly from the header', () => {
    renderNavbar()
    fireEvent.click(screen.getByRole('button', { name: 'Connect Wallet' }))
    expect(screen.getByRole('dialog', { name: 'Wallets' })).toBeInTheDocument()
  })

  it('logs out the connected account from the drawer', async () => {
    mockConnected = true
    renderNavbar()
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu', hidden: true }))
    fireEvent.click(screen.getByRole('button', { name: 'Log out' }))
    expect(mockSetActiveAccount).toHaveBeenCalledWith(undefined)
    await waitFor(() => expect(screen.queryByLabelText('Mobile navigation')).not.toBeInTheDocument())
  })

  it('closes the drawer when navigating', async () => {
    renderNavbar()
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu', hidden: true }))
    const drawer = screen.getByRole('dialog', { name: 'Mobile navigation' })
    fireEvent.click(within(drawer).getByRole('link', { name: 'Explore' }))
    await waitFor(() => expect(screen.queryByLabelText('Mobile navigation')).not.toBeInTheDocument())
    expect(screen.getByRole('link', { name: 'Explore' })).toHaveAttribute('aria-current', 'page')
  })

  it('dismisses an open drawer when switching to the desktop header', async () => {
    renderNavbar()
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu', hidden: true }))
    act(() => mockDesktopChange({ matches: true }))
    await waitFor(() => expect(screen.queryByLabelText('Mobile navigation')).not.toBeInTheDocument())
  })

  it('marks the Home navigation item active on the root route', () => {
    renderNavbar('/')

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
  })

  it('marks Profile active on the profile route', () => {
    renderNavbar('/profile')
    expect(screen.getByRole('link', { name: 'Profile' })).toHaveAttribute('aria-current', 'page')
  })

  it('opens the account index selector from the warning button', () => {
    const { container } = renderNavbar()

    fireEvent.click(screen.getByRole('button', { name: 'Open account index selector' }))
    expect(container.querySelector('[data-test="index-selector-modal"]')).toBeInTheDocument()
  })
})
