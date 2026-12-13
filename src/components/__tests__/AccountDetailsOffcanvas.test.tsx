import { fireEvent, render, screen, within } from '@testing-library/react'
import type { ReactElement } from 'react'
import { of } from 'rxjs'
import { ThemeProvider } from 'styled-components'
import { ChainState, useAssetHub, usePeople } from '@/chain/ChainProvider'
import { getAccountIndex } from '@/chain/indices'
import { getIdentity } from '@/chain/people/identity'
import { useSociety } from '@/chain/society/SocietyContext'
import { accountIndexToString } from '@/chain/ss58'
import type { SocietyMember } from '@/chain/types'
import { AccountDetailsOffcanvas } from '@/components/AccountDetailsOffcanvas'
import { useProofOfInkSource } from '@/hooks/useProofOfInkSource'
import { BiddersList } from '@/pages/explore/BiddersPage/BiddersList'
import { CandidatesList } from '@/pages/explore/CandidatesPage/components/CandidatesList'
import { MembersList } from '@/pages/explore/MembersPage/components/MembersList'
import { Theme } from '@/styles/Theme'

jest.mock('../../chain/ChainProvider', () => ({
  ChainState: { ready: 'ready', disconnected: 'disconnected', error: 'error' },
  useAssetHub: jest.fn(),
  usePeople: jest.fn()
}))
jest.mock('../../chain/indices', () => ({
  ...jest.requireActual('../../chain/indices'),
  getAccountIndex: jest.fn()
}))
jest.mock('../../chain/people/identity', () => ({ getIdentity: jest.fn() }))
jest.mock('../../chain/society/SocietyContext', () => ({ useSociety: jest.fn() }))
jest.mock('../../chain/society/tx', () => ({ submitTx: jest.fn() }))
jest.mock('../../account/AccountContext', () => ({ useAccount: () => ({ level: 'human' }) }))
jest.mock('../../pages/explore/components/Identicon', () => ({ Identicon: () => <span>Identicon</span> }))
jest.mock('../../pages/explore/CandidatesPage/components/VoteButton', () => ({ VoteButton: () => null }))
jest.mock('../../pages/explore/CandidatesPage/components/DropButton', () => ({ DropButton: () => null }))
jest.mock('../../hooks/useProofOfInkSource', () => ({ useProofOfInkSource: jest.fn() }))

const accountId = 'DStNJBURehW6icaAxJRehbGQpJW2xqob4UKa778HN3uvxNX'
const otherAccountId = 'F7Hs'
const renderPanel = (element: ReactElement) => render(<ThemeProvider theme={Theme}>{element}</ThemeProvider>)
const member: SocietyMember = {
  accountId,
  hasPayouts: false,
  hasStrikes: false,
  isDefender: false,
  isDefenderVoter: false,
  isFounder: false,
  isHead: false,
  isSkeptic: false,
  isSuspended: false,
  isWarned: false,
  payouts: [],
  strikes: 0,
  strikesCount: 0,
  rank: 0
}

beforeEach(() => {
  ;(useProofOfInkSource as jest.Mock).mockReturnValue({ data: null, isLoading: false, error: null })
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockReturnValue({ matches: false, addListener: jest.fn(), removeListener: jest.fn() })
  })
  ;(useAssetHub as jest.Mock).mockReturnValue({
    api: {
      query: {
        Society: {
          Votes: { getValues: () => Promise.resolve([]) },
          RoundCount: { watchValue: () => of({ value: 1 }) }
        }
      }
    },
    state: ChainState.ready
  })
  ;(usePeople as jest.Mock).mockReturnValue({ api: {}, state: ChainState.ready })
  ;(useSociety as jest.Mock).mockReturnValue({ memberEntries: { data: [], error: null } })
  ;(getAccountIndex as jest.Mock).mockResolvedValue('0')
  ;(getIdentity as jest.Mock).mockResolvedValue({
    info: { display: 'Cyborg Alice', matrix: '@alice:matrix.org', email: 'alice@example.org' },
    judgements: []
  })
})

it.each(['member', 'defender', 'candidate', 'bidder'])('opens shared account details from a %s row', async (type) => {
  const list =
    type === 'bidder' ? (
      <BiddersList
        bids={[{ who: accountId, kindType: 'Deposit', value: 1n }]}
        activeAccount={undefined}
        handleResult={jest.fn()}
      />
    ) : type === 'candidate' ? (
      <CandidatesList
        candidates={[{
          accountId,
          round: 0,
          bid: 1n,
          kindType: 'Deposit',
          tally: { approvals: 0, rejections: 0 },
          skepticStruck: false
        }]}
        activeAccount={undefined}
        handleUpdate={jest.fn()}
      />
    ) : (
      <MembersList
        members={[{ ...member, isDefender: type === 'defender' }]}
        activeAccount={undefined}
        handleUpdate={jest.fn()}
      />
    )
  renderPanel(list)
  const trigger = await screen.findByRole('button', { name: 'Cyborg Alice' })
  fireEvent.keyDown(trigger, { key: 'Enter' })
  const panel = await screen.findByRole('dialog')
  expect(await within(panel).findByText('alice@example.org')).toBeInTheDocument()
  expect(within(panel).getByText('@alice:matrix.org')).toBeInTheDocument()
  expect(within(panel).getByText('Index: 0')).toBeInTheDocument()
  expect(within(panel).getByRole('link', { name: 'View on Subscan' })).toHaveAttribute(
    'href', `https://kusama.subscan.io/account/${accountId}`
  )
})

it('shows an address and Subscan link without an identity or index', async () => {
  ;(getIdentity as jest.Mock).mockResolvedValue(null)
  ;(getAccountIndex as jest.Mock).mockResolvedValue(undefined)
  renderPanel(<AccountDetailsOffcanvas accountId={accountId} show onClose={jest.fn()} />)
  expect(await screen.findByText('No on-chain identity set.')).toBeInTheDocument()
  expect(screen.getByText('Proof-of-Ink unavailable for this account.')).toBeInTheDocument()
  expect(screen.getByText(accountId)).toBeInTheDocument()
  expect(screen.queryByText(/^Index:/)).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'View on Subscan' })).toHaveAttribute('rel', 'noopener noreferrer')
})

it.each([
  { rank: 0, strikes: 0 },
  { rank: 1, strikes: 3 }
])('shows the selected member level, rank $rank and strikes $strikes', async ({ rank, strikes }) => {
  ;(useSociety as jest.Mock).mockReturnValue({
    memberEntries: { data: [{ accountId, member: { rank, strikes } }], error: null }
  })
  renderPanel(<AccountDetailsOffcanvas accountId={accountId} show onClose={jest.fn()} />)
  expect(await screen.findByText('CYBORG')).toBeInTheDocument()
  expect(screen.getByText(`Rank: ${rank}`)).toBeInTheDocument()
  expect(screen.getByText(`Strikes: ${strikes}`)).toBeInTheDocument()
  await screen.findByText('alice@example.org')
})

it('does not show member badges for a non-member', async () => {
  ;(useSociety as jest.Mock).mockReturnValue({
    memberEntries: { data: [{ accountId, member: { rank: 1, strikes: 3 } }], error: null }
  })
  renderPanel(<AccountDetailsOffcanvas accountId={otherAccountId} show onClose={jest.fn()} />)
  await screen.findByText('alice@example.org')
  expect(screen.queryByText('CYBORG')).not.toBeInTheDocument()
  expect(screen.queryByText(/^Rank:/)).not.toBeInTheDocument()
  expect(screen.queryByText(/^Strikes:/)).not.toBeInTheDocument()
})

it('retries a cached index rejection without blocking identity or Subscan', async () => {
  const getEntries = jest
    .fn()
    .mockRejectedValueOnce(new Error('Index lookup failed'))
    .mockResolvedValue([{ keyArgs: [42], value: [accountId, 0n, false] }])
  ;(useAssetHub as jest.Mock).mockReturnValue({
    api: { query: { Indices: { Accounts: { getEntries } } } },
    state: ChainState.ready
  })
  ;(getAccountIndex as jest.Mock).mockImplementation(
    jest.requireActual<{ getAccountIndex: typeof getAccountIndex }>('../../chain/indices').getAccountIndex
  )
  renderPanel(<AccountDetailsOffcanvas accountId={accountId} show onClose={jest.fn()} />)

  const indexError = await screen.findByRole('region', { name: 'Account index' })
  expect(within(indexError).getByText('Index lookup failed')).toBeInTheDocument()
  expect(await screen.findByText('alice@example.org')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'View on Subscan' })).toHaveAttribute(
    'href', `https://kusama.subscan.io/account/${accountId}`
  )

  fireEvent.click(within(indexError).getByRole('button', { name: 'Retry' }))

  expect(await screen.findByText(`Index: ${accountIndexToString(42)}`)).toBeInTheDocument()
  expect(screen.queryByText('Index lookup failed')).not.toBeInTheDocument()
  expect(getEntries).toHaveBeenCalledTimes(2)
  expect(screen.getByText('alice@example.org')).toBeInTheDocument()
})

it('keeps identity fields that have no display name', async () => {
  ;(getIdentity as jest.Mock).mockResolvedValue({ info: { email: 'alice@example.org' }, judgements: [] })
  renderPanel(<AccountDetailsOffcanvas accountId={accountId} show onClose={jest.fn()} />)
  expect(await screen.findByText('alice@example.org')).toBeInTheDocument()
  expect(screen.queryByText('No on-chain identity set.')).not.toBeInTheDocument()
})

it('does not block account links when People chain is disconnected', async () => {
  ;(usePeople as jest.Mock).mockReturnValue({ api: null, state: ChainState.disconnected })
  renderPanel(<AccountDetailsOffcanvas accountId={accountId} show onClose={jest.fn()} />)
  expect(await screen.findByText('Identity unavailable while People chain is disconnected.')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'View on Subscan' })).toBeInTheDocument()
})

it('clears the previous identity immediately when changing accounts', async () => {
  const view = renderPanel(<AccountDetailsOffcanvas accountId={accountId} show onClose={jest.fn()} />)
  await screen.findByText('alice@example.org')
  ;(getIdentity as jest.Mock).mockReturnValue(new Promise(() => {}))
  view.rerender(
    <ThemeProvider theme={Theme}>
      <AccountDetailsOffcanvas accountId={otherAccountId} show onClose={jest.fn()} />
    </ThemeProvider>
  )
  expect(screen.queryByText('alice@example.org')).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'View on Subscan' })).toHaveAttribute(
    'href', `https://kusama.subscan.io/account/${otherAccountId}`
  )
  await screen.findByText('Index: 0')
})

it('closes through the panel close button', async () => {
  const onClose = jest.fn()
  renderPanel(<AccountDetailsOffcanvas accountId={accountId} show onClose={onClose} />)
  await screen.findByText('alice@example.org')
  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(onClose).toHaveBeenCalledTimes(1)
})

it('shows the member identity and PoI thumbnail and opens details from the image', async () => {
  ;(useProofOfInkSource as jest.Mock).mockReturnValue({
    data: { folderHash: 'QmGallery', gateway: 'https://example.org' },
    isLoading: false,
    error: null
  })
  renderPanel(<MembersList members={[member]} activeAccount={undefined} handleUpdate={jest.fn()} />)
  expect(await screen.findByText('Cyborg Alice')).toBeInTheDocument()
  const thumbnail = screen.getByAltText(`Proof-of-Ink for ${accountId}`)
  expect(thumbnail).toHaveAttribute('src', `https://example.org/ipfs/QmGallery/${accountId}.jpg`)
  fireEvent.load(thumbnail)
  fireEvent.click(screen.getByRole('button', { name: `View Proof-of-Ink and account details for ${accountId}` }))
  const panel = await screen.findByRole('dialog')
  expect(await within(panel).findByText('Cyborg Alice')).toBeInTheDocument()
  expect(within(panel).getByAltText(`Proof-of-Ink for ${accountId}`)).toHaveAttribute(
    'src', thumbnail.getAttribute('src')
  )
})

it('keeps the member selectable when both identity and thumbnail are missing', async () => {
  ;(getIdentity as jest.Mock).mockResolvedValue(null)
  renderPanel(<MembersList members={[member]} activeAccount={undefined} handleUpdate={jest.fn()} />)
  const trigger = screen.getByRole('button', { name: new RegExp(`^${accountId.slice(0, 8)}`) })
  expect(trigger).toHaveTextContent(accountId.slice(0, 8))
  expect(screen.getByTitle('Proof-of-Ink unavailable')).toBeInTheDocument()
  fireEvent.keyDown(trigger, { key: ' ' })
  const panel = await screen.findByRole('dialog')
  expect(await within(panel).findByText('No on-chain identity set.')).toBeInTheDocument()
  expect(within(panel).getByText('Proof-of-Ink unavailable for this account.')).toBeInTheDocument()
})
