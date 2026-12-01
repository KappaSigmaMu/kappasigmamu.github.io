import { fireEvent, render, screen, within } from '@testing-library/react'
import type { ReactElement } from 'react'
import { of } from 'rxjs'
import { ThemeProvider } from 'styled-components'
import { ChainState, useAssetHub, usePeople } from '@/chain/ChainProvider'
import { getAccountIndex } from '@/chain/indices'
import { getIdentity } from '@/chain/people/identity'
import { useSociety } from '@/chain/society/SocietyContext'
import type { SocietyMember } from '@/chain/types'
import { AccountDetailsOffcanvas } from '@/components/AccountDetailsOffcanvas'
import { BiddersList } from '@/pages/explore/BiddersPage/BiddersList'
import { CandidatesList } from '@/pages/explore/CandidatesPage/components/CandidatesList'
import { MembersList } from '@/pages/explore/MembersPage/components/MembersList'
import { Theme } from '@/styles/Theme'

jest.mock('../../chain/ChainProvider', () => ({
  ChainState: { ready: 'ready', disconnected: 'disconnected', error: 'error' },
  useAssetHub: jest.fn(),
  usePeople: jest.fn()
}))
jest.mock('../../chain/indices', () => ({ getAccountIndex: jest.fn() }))
jest.mock('../../chain/people/identity', () => ({ getIdentity: jest.fn() }))
jest.mock('../../chain/society/SocietyContext', () => ({ useSociety: jest.fn() }))
jest.mock('../../chain/society/tx', () => ({ submitTx: jest.fn() }))
jest.mock('../../account/AccountContext', () => ({ useAccount: () => ({ level: 'human' }) }))
jest.mock('../../pages/explore/components/Identicon', () => ({ Identicon: () => <span>Identicon</span> }))
jest.mock('../../pages/explore/CandidatesPage/components/VoteButton', () => ({ VoteButton: () => null }))
jest.mock('../../pages/explore/CandidatesPage/components/DropButton', () => ({ DropButton: () => null }))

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
  const trigger = await screen.findByRole('button', { name: `View account details for ${accountId}` })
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
  expect(screen.getByText(accountId)).toBeInTheDocument()
  expect(screen.queryByText(/^Index:/)).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'View on Subscan' })).toHaveAttribute('rel', 'noopener noreferrer')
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
})

it('closes through the panel close button', async () => {
  const onClose = jest.fn()
  renderPanel(<AccountDetailsOffcanvas accountId={accountId} show onClose={onClose} />)
  await screen.findByText('alice@example.org')
  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(onClose).toHaveBeenCalledTimes(1)
})
