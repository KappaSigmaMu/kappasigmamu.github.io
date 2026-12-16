import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { ThemeProvider } from 'styled-components'
import { JourneyPage } from '../JourneyPage'
import { ProfilePage } from '../ProfilePage'
import type { SocietyAccountLevel } from '@/chain/society/queries'
import { submitTx } from '@/chain/society/tx'
import { normalizeAddress } from '@/chain/ss58'
import { Theme } from '@/styles/Theme'

const ADDRESS = '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY'
let mockLevel: SocietyAccountLevel = 'human'
let mockConnected = true
let mockDefender: string | undefined
let mockRank = 0
let mockBlock: number | undefined = 5
let mockSigner = true
let mockLoading = false
let mockError: Error | null = null
const mockClaim = jest.fn()
const mockUnbid = jest.fn()

jest.mock('../../account/AccountContext', () => ({
  useAccount: () => ({
    activeAccount: mockConnected ? { address: ADDRESS, name: 'Alice' } : undefined,
    level: mockLevel,
    isLevelLoading: mockLoading,
    isSignerLoading: false,
    txCreator: mockSigner ? () => undefined : undefined
  })
}))
jest.mock('../../chain/ChainProvider', () => ({
  ChainState: { ready: 'ready' },
  useAssetHub: () => ({ state: 'ready', api: { tx: { Society: { claim_membership: mockClaim, unbid: mockUnbid } } } })
}))
jest.mock('../../chain/society/SocietyContext', () => ({
  useSociety: () => ({
    info: { data: { defender: mockDefender }, isLoading: false, error: mockError },
    bids: { data: [{ who: ADDRESS, kind: { type: 'Deposit' } }], error: null },
    candidates: { data: [], error: null },
    memberEntries: {
      data: mockLevel === 'cyborg' ? [{ accountId: ADDRESS, member: { rank: mockRank, strikes: 0 } }] : [],
      error: null
    }
  })
}))
jest.mock('../../chain/hooks', () => ({
  useChainQuery: () => ({ data: '42', isLoading: false, error: null, refetch: jest.fn() })
}))
jest.mock('../../hooks/useConsts', () => ({ useConsts: () => ({ votingPeriod: 10, claimPeriod: 5 }) }))
jest.mock('../../hooks/useRelayChainBlockNumber', () => ({ useRelayChainBlockNumber: () => mockBlock }))
jest.mock('../../components/AccountIdentity', () => ({ AccountIdentity: () => <>Alice</> }))
jest.mock('../../components/Wallets', () => ({
  Wallets: ({ show }: { show: boolean }) => show ? <div role="dialog">Select wallet</div> : null
}))
jest.mock('../../components/IndexSelectorModal', () => ({ IndexSelectorModal: () => null }))
jest.mock('../../pages/explore/components/Identicon', () => ({ Identicon: () => null }))
jest.mock('../../chain/society/tx', () => ({ submitTx: jest.fn() }))

const Location = () => {
  const location = useLocation()
  return <output aria-label="location">{location.pathname}{location.search}{location.hash}</output>
}
const renderProfile = (route = '/profile?rpc=ws://localhost:8000') => render(
  <MemoryRouter initialEntries={[route]}>
    <ThemeProvider theme={Theme}>
      <Routes>
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/account" element={<JourneyPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
      <Location />
    </ThemeProvider>
  </MemoryRouter>
)

beforeEach(() => {
  mockLevel = 'human'
  mockConnected = true
  mockDefender = undefined
  mockRank = 0
  mockBlock = 5
  mockSigner = true
  mockLoading = false
  mockError = null
})

it.each(['/journey', '/account'])('redirects legacy %s without losing RPC settings or anchors', (route) => {
  renderProfile(`${route}?rpc=ws://localhost:8000&claim=true#journey`)
  expect(screen.getByLabelText('location')).toHaveTextContent('/profile?rpc=ws://localhost:8000&claim=true#journey')
})

it('lets a disconnected visitor browse stages without enabling account actions', () => {
  mockConnected = false
  renderProfile()
  expect(screen.queryByText('You are here')).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Submit a Bid' })).toBeDisabled()
  fireEvent.click(screen.getByRole('button', { name: 'Connect Wallet' }))
  expect(screen.getByRole('dialog')).toHaveTextContent('Select wallet')
  fireEvent.click(screen.getByRole('button', { name: 'Step 3 Candidate' }))
  expect(screen.getByRole('button', { name: 'Submit Proof of Ink' })).toBeDisabled()
  expect(screen.getByRole('button', { name: 'Claim Membership' })).toBeDisabled()
})

it.each([
  ['human', 'Human', 'Submit a Bid'],
  ['bidder', 'Bidder', 'Remove Bid'],
  ['candidate', 'Candidate', 'Submit Proof of Ink'],
  ['cyborg', 'Cyborg', 'Vote on Candidates']
] as const)('shows the %s account’s current stage and action', (level, title, action) => {
  mockLevel = level
  renderProfile()
  const currentStage = screen.getByRole('button', { name: new RegExp(`Step .* ${title} You are here`) })
  expect(currentStage).toHaveAttribute('aria-current', 'step')
  expect(screen.getByText(action)).not.toBeDisabled()
  expect(screen.getByRole('img', { name: `${title} journey canary` })).toBeInTheDocument()
})

it('links directly to the Proof of Ink gallery and rules with the RPC settings', () => {
  mockLevel = 'candidate'
  renderProfile()
  expect(screen.getByRole('link', { name: 'View Gallery' }))
    .toHaveAttribute('href', '/explore/poi/gallery?rpc=ws://localhost:8000')
  expect(screen.getByRole('link', { name: 'Proof of Ink rules' }))
    .toHaveAttribute('href', '/explore/poi/rules?rpc=ws://localhost:8000')
  expect(screen.getByRole('link', { name: 'Proof of Ink gallery' }))
    .toHaveAttribute('href', '/explore/poi/gallery?rpc=ws://localhost:8000')
})

it('recognizes the defending member across address prefixes', () => {
  mockLevel = 'cyborg'
  mockDefender = normalizeAddress(ADDRESS, 2)
  renderProfile()
  expect(screen.getByRole('button', { name: 'Side path Defender You are here' }))
    .toHaveAttribute('aria-current', 'step')
  expect(screen.getByRole('link', { name: 'Submit Proof of Ink' }))
    .toHaveAttribute('href', '/explore/poi/submit?rpc=ws://localhost:8000')
})

it('goes straight from Cyborg to Ranked and keeps the account marker on Ranked during a challenge preview', () => {
  mockLevel = 'cyborg'
  mockRank = 1
  renderProfile()
  const ranked = screen.getByRole('button', { name: 'Step 5 Ranked You are here' })
  expect(ranked).toHaveAttribute('aria-current', 'step')
  expect(screen.getByRole('link', { name: 'View Payouts' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Side path Defender' }))
  expect(screen.getByRole('button', { name: 'Submit Proof of Ink' })).toBeDisabled()
  expect(ranked).toHaveAttribute('aria-current', 'step')
  fireEvent.click(screen.getByRole('button', { name: 'Previous level' }))
  expect(screen.getByRole('img', { name: 'Cyborg journey canary' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Next level' }))
  expect(ranked).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('button', { name: 'Next level' })).toBeDisabled()
})

it('previews other stages without moving You are here or enabling their actions', () => {
  renderProfile()
  fireEvent.click(screen.getByRole('button', { name: 'Next level' }))
  expect(screen.getByRole('button', { name: 'Remove Bid' })).toBeDisabled()
  expect(screen.getByRole('button', { name: 'Step 1 Human You are here' })).toHaveAttribute('aria-current', 'step')
  fireEvent.click(screen.getByRole('button', { name: 'Back to my level' }))
  expect(screen.getByRole('link', { name: 'Submit a Bid' }))
    .toHaveAttribute('href', '/explore/bidders?rpc=ws://localhost:8000')
  expect(screen.getByRole('button', { name: 'Previous level' })).toBeDisabled()
})

it('preserves the legacy claim override for candidates during voting', () => {
  mockLevel = 'candidate'
  renderProfile('/journey?claim=true')
  expect(screen.getByRole('button', { name: 'Claim Membership' })).toBeEnabled()
  expect(screen.getByText("It's claim time!")).toBeInTheDocument()
})

it('lets candidates resume claiming without losing their RPC settings', () => {
  mockLevel = 'candidate'
  renderProfile()
  fireEvent.click(screen.getByRole('link', { name: "I've already submitted Proof of Ink" }))
  expect(screen.getByRole('button', { name: 'Claim Membership' })).toBeEnabled()
  expect(screen.getByLabelText('location')).toHaveTextContent(
    '/profile?rpc=ws%3A%2F%2Flocalhost%3A8000&claim=true'
  )
})

it.each([undefined, 0, 9, 15])('keeps claims disabled outside a known claim period at block %s', (block) => {
  mockLevel = 'candidate'
  mockBlock = block
  renderProfile()
  expect(screen.getByRole('button', { name: 'Claim Membership' })).toBeDisabled()
})

it('submits membership claims only after voting has ended', () => {
  mockLevel = 'candidate'
  mockBlock = 10
  renderProfile()
  fireEvent.click(screen.getByRole('button', { name: 'Claim Membership' }))
  expect(mockClaim).toHaveBeenCalledTimes(1)
  expect(submitTx).toHaveBeenCalledTimes(1)
})

it('keeps claim disabled for a watch-only account', () => {
  mockLevel = 'candidate'
  mockBlock = 10
  mockSigner = false
  renderProfile()
  expect(screen.getByRole('button', { name: 'Claim Membership' })).toBeDisabled()
})

it('disables actions when Society data cannot be loaded', () => {
  mockError = new Error('RPC unavailable')
  renderProfile()
  expect(screen.getByRole('alert')).toHaveTextContent('RPC unavailable')
  expect(screen.getByRole('button', { name: 'Submit a Bid' })).toBeDisabled()
})

it('resets the preview when the account level changes', () => {
  const view = renderProfile()
  fireEvent.click(screen.getByRole('button', { name: 'Step 5 Ranked' }))
  mockLevel = 'bidder'
  view.rerender(<MemoryRouter><ThemeProvider theme={Theme}><ProfilePage /></ThemeProvider></MemoryRouter>)
  expect(screen.getByRole('button', { name: 'Step 2 Bidder You are here' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('button', { name: 'Remove Bid' })).toBeEnabled()
})
