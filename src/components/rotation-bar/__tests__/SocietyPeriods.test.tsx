import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ThemeProvider } from 'styled-components'
import { getSocietyPeriods } from '../helpers/periods'
import { SocietyPeriods } from '../SocietyPeriods'
import { useChainSub } from '@/chain/hooks'
import { useSocietyPeriods } from '@/hooks/useSocietyPeriods'
import { Theme } from '@/styles/Theme'

jest.mock('@/chain/ChainProvider', () => ({ useAssetHub: () => ({ api: undefined }) }))
jest.mock('@/chain/hooks', () => ({ useChainSub: jest.fn() }))
jest.mock('@/hooks/useSocietyPeriods', () => ({ useSocietyPeriods: jest.fn() }))

const renderPeriods = () => (
  <ThemeProvider theme={Theme}>
    <MemoryRouter initialEntries={['/explore/members?rpc=local']}><SocietyPeriods /></MemoryRouter>
  </ThemeProvider>
)

beforeEach(() => {
  jest.mocked(useChainSub).mockReturnValue({
    data: { value: 42 }, error: null, isLoading: false, refetch: jest.fn()
  })
})

it('shows loading instead of an invented countdown before the relay block arrives', () => {
  jest.mocked(useSocietyPeriods).mockReturnValue(null)
  render(renderPeriods())
  expect(screen.getByRole('status')).toHaveTextContent('Loading periods')
  expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Cyborg guide' })).toHaveAttribute('href', '/guide?rpc=local')
})

it('updates the active period and countdown when the relay block crosses a boundary', () => {
  jest.mocked(useSocietyPeriods).mockReturnValue(getSocietyPeriods(3, 4, 2, 10))
  const { rerender } = render(renderPeriods())
  expect(screen.getByText('42')).toBeInTheDocument()
  expect(screen.getByRole('progressbar', { name: 'Voting Period progress' })).toHaveAttribute('aria-valuenow', '75')
  expect(screen.getByRole('progressbar', { name: 'Voting Period progress' }))
    .toHaveAttribute('aria-valuetext', '0d 0h 0m 6s remaining')

  jest.mocked(useSocietyPeriods).mockReturnValue(getSocietyPeriods(4, 4, 2, 10))
  rerender(renderPeriods())
  expect(screen.queryByRole('progressbar', { name: 'Voting Period progress' })).not.toBeInTheDocument()
  expect(screen.getByRole('progressbar', { name: 'Claim Period progress' })).toHaveAttribute('aria-valuenow', '0')
  expect(screen.getByRole('progressbar', { name: 'Challenge Period progress' })).toHaveAttribute('aria-valuenow', '40')
})
