import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ThemeProvider } from 'styled-components'
import { ProfilePage } from '../ProfilePage'
import { clearIndicesCache } from '@/chain/indices'
import { submitTx } from '@/chain/society/tx'
import { accountIndexToString } from '@/chain/ss58'
import { Theme } from '@/styles/Theme'

const ADDRESS = '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY'
const OTHER_ADDRESS = '5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty'
let mockDisplay = 'Alice'
let mockEntries: { keyArgs: [number]; value: [string, bigint, boolean] }[] = []
const mockApi = {
  query: { Indices: { Accounts: { getEntries: jest.fn() } } },
  constants: { Indices: { Deposit: jest.fn() } },
  tx: { Indices: { claim: jest.fn(), free: jest.fn(), freeze: jest.fn() } }
}

jest.mock('../../account/useProfile', () => ({
  useProfile: () => ({
    activeAccount: { address: ADDRESS, name: 'Alice' },
    level: 'human', loading: false, error: null, member: undefined, actionState: {}
  })
}))
jest.mock('../../account/AccountContext', () => ({
  useAccount: () => ({
    activeAccount: { address: ADDRESS, name: 'Alice' },
    txCreator: () => undefined,
    isSignerLoading: false
  })
}))
jest.mock('../../chain/ChainProvider', () => ({ useAssetHub: () => ({ api: mockApi }) }))
jest.mock('../../hooks/useAccountIdentity', () => ({
  useAccountIdentity: () => ({ info: { display: mockDisplay }, judgements: [] })
}))
jest.mock('../../components/NextStep', () => ({ NextStep: () => null }))
jest.mock('../../components/Wallets', () => ({ Wallets: () => null }))
jest.mock('../../pages/explore/components/Identicon', () => ({ Identicon: () => null }))
jest.mock('../../pages/explore/helpers', () => ({
  toastByStatus: { success: jest.fn(), error: jest.fn(), loading: jest.fn() }
}))
jest.mock('../../chain/society/tx', () => ({ submitTx: jest.fn() }))

const renderProfile = () => render(
  <MemoryRouter>
    <ThemeProvider theme={Theme}><ProfilePage /></ThemeProvider>
  </MemoryRouter>
)

beforeEach(() => {
  mockDisplay = 'Alice'
  mockEntries = []
  mockApi.query.Indices.Accounts.getEntries.mockImplementation(async () => mockEntries)
  mockApi.constants.Indices.Deposit.mockResolvedValue(1n)
  clearIndicesCache(mockApi as unknown as Parameters<typeof clearIndicesCache>[0])
  jest.mocked(submitTx).mockReset()
})

it('loads current availability on the first open and again after reopening', async () => {
  renderProfile()
  await screen.findByText('Not set')
  mockEntries = [{ keyArgs: [0], value: [OTHER_ADDRESS, 1n, false] }]
  fireEvent.click(screen.getByRole('button', { name: 'Set Index' }))
  const firstDialog = within(screen.getByRole('dialog'))
  await firstDialog.findByRole('button', { name: /ID: 1 Available/ })
  expect(firstDialog.queryByRole('button', { name: /ID: 0 Available/ })).not.toBeInTheDocument()
  fireEvent.click(firstDialog.getByRole('button', { name: 'Close' }))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  await screen.findByText('Not set')

  mockEntries = [...mockEntries, { keyArgs: [1], value: [OTHER_ADDRESS, 1n, false] }]
  fireEvent.click(screen.getByRole('button', { name: 'Set Index' }))
  const reopenedDialog = within(screen.getByRole('dialog'))
  await reopenedDialog.findByRole('button', { name: /ID: 2 Available/ })
  expect(reopenedDialog.queryByRole('button', { name: /ID: 1 Available/ })).not.toBeInTheDocument()
})

it.each(['Claim', 'Free'] as const)('updates the displayed index after %s with the selector open', async (action) => {
  const assignment = { keyArgs: [7] as [number], value: [ADDRESS, 1n, false] as [string, bigint, boolean] }
  if (action === 'Free') mockEntries = [assignment]
  const { container } = renderProfile()
  const profile = within(container)
  await profile.findByText(action === 'Claim' ? 'Not set' : accountIndexToString(7))
  fireEvent.click(screen.getByRole('button', { name: 'Set Index' }))
  const dialog = within(screen.getByRole('dialog'))
  fireEvent.click(await dialog.findByRole('button', { name: /ID: 7 / }))
  jest.mocked(submitTx).mockImplementation(async (_tx, _creator, { onStatusChange }) => {
    mockEntries = action === 'Claim' ? [assignment] : []
    onStatusChange({ loading: false, status: 'success', message: 'Index updated' })
  })
  fireEvent.click(dialog.getByRole('button', { name: action }))
  await profile.findByText(action === 'Claim' ? accountIndexToString(7) : 'Not set')
  expect(screen.getByRole('dialog')).toBeInTheDocument()
})

it('refreshes the profile when a claim finishes after the selector is closed', async () => {
  renderProfile()
  await screen.findByText('Not set')
  fireEvent.click(screen.getByRole('button', { name: 'Set Index' }))
  const dialog = within(screen.getByRole('dialog'))
  fireEvent.click(await dialog.findByRole('button', { name: /ID: 7 Available/ }))
  fireEvent.click(dialog.getByRole('button', { name: 'Claim' }))
  const { onStatusChange } = jest.mocked(submitTx).mock.calls[0][2]
  fireEvent.click(dialog.getByRole('button', { name: 'Close' }))
  await screen.findByText('Not set')
  act(() => {
    mockEntries = [{ keyArgs: [7], value: [ADDRESS, 1n, false] }]
    onStatusChange({ loading: false, status: 'success', message: 'Index claimed' })
  })
  await screen.findByText(accountIndexToString(7))
})

it('allows a long unbroken identity to shrink and wrap on a mobile viewport', async () => {
  const originalWidth = window.innerWidth
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 })
  mockDisplay = 'LongUnbrokenIdentity'.repeat(16)
  try {
    renderProfile()
    await screen.findByText('Not set')
    const identity = screen.getByText(mockDisplay)
    await waitFor(() => {
      expect(window.getComputedStyle(identity).minWidth).toBe('0')
      expect(window.getComputedStyle(identity).overflowWrap).toBe('anywhere')
    })
  } finally {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalWidth })
  }
})
