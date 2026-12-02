import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { ThemeProvider } from 'styled-components'
import type { InteractiveModelProps } from '@/canary-component'
import { InteractiveCanary } from '@/components/InteractiveCanary'
import { LandingPage } from '@/pages/LandingPage'
import { Theme } from '@/styles/Theme'

const ALICE = '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY'
const BOB = '5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty'
let mockModelError = false
const members = [
  { accountId: ALICE, member: { strikes: 2 } },
  { accountId: BOB, member: { strikes: 0 } }
]
let mockMembers: typeof members | undefined = members

beforeEach(() => {
  mockMembers = members
  jest.useFakeTimers()
})

afterEach(() => {
  jest.useRealTimers()
})

jest.mock('../../canary-component', () => ({
  defaultConfig: { canary: {} },
  InteractiveModel: ({ nodes = [], onNodeHover, onNodeSelect }: InteractiveModelProps) => {
    if (mockModelError) throw new Error('THREE.WebGLRenderer: Error creating WebGL context')
    return (
      <div>
        <canvas aria-label="Canary model surface" />
        {nodes.map(({ hash }, index) => (
          <div key={hash}>
            <button onClick={() => onNodeHover?.(hash)}>Hover member {index + 1}</button>
            <button onClick={() => onNodeSelect?.(hash)}>Select member {index + 1}</button>
          </div>
        ))}
        <button onClick={() => onNodeHover?.(null)}>Leave node</button>
        <button onClick={() => onNodeSelect?.(null)}>Empty canvas</button>
      </div>
    )
  }
}))
jest.mock('../../chain/society/SocietyContext', () => ({
  useSociety: () => ({
    memberEntries: {
      data: mockMembers
    }
  })
}))
jest.mock('../../components/AccountIdentity', () => ({
  AccountIdentity: ({ accountId }: { accountId: string }) => <>{accountId === ALICE ? 'Alice' : 'Bob'}</>
}))
jest.mock('../../components/AccountProofOfInk', () => ({
  AccountProofOfInk: ({ accountId }: { accountId: string }) => <img alt={`Proof-of-Ink for ${accountId}`} />
}))
jest.mock('../../components/AccountDetailsOffcanvas', () => ({
  AccountDetailsOffcanvas: ({ accountId, show, onClose }: {
    accountId: string
    show: boolean
    onClose: () => void
  }) => show ? (
    <div role="dialog" aria-label="Account details">
      {accountId}
      <button onClick={onClose}>Close account details</button>
    </div>
  ) : null
}))

const canary = () => (
  <MemoryRouter>
    <ThemeProvider theme={Theme}>
      <InteractiveCanary />
    </ThemeProvider>
  </MemoryRouter>
)

const renderCanary = () => render(canary())

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

it('previews a hovered member and allows a grace period on hover-out', () => {
  renderCanary()
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()

  click('Hover member 1')
  const card = screen.getByTestId('member-preview-card')
  expect(within(card).getByText('Alice')).toBeInTheDocument()
  expect(within(card).getByText('Cyborg')).toBeInTheDocument()
  expect(within(card).getByText('Strikes: 2')).toBeInTheDocument()
  expect(within(card).getByAltText(`Proof-of-Ink for ${ALICE}`)).toBeInTheDocument()

  click('Leave node')
  act(() => { jest.advanceTimersByTime(249) })
  expect(screen.getByTestId('member-preview-card')).toBeInTheDocument()
  act(() => { jest.advanceTimersByTime(1) })
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()
})

it('keeps an unpinned preview while entering the card and hides it after leaving', () => {
  renderCanary()
  click('Hover member 1')
  click('Leave node')
  act(() => { jest.advanceTimersByTime(200) })
  const card = screen.getByTestId('member-preview-card')
  fireEvent.pointerEnter(card)
  act(() => { jest.advanceTimersByTime(500) })
  expect(card).toBeInTheDocument()
  fireEvent.pointerLeave(card)
  act(() => { jest.advanceTimersByTime(250) })
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()
})

it('cancels an old hover timeout when entering another node', () => {
  renderCanary()
  click('Hover member 1')
  click('Leave node')
  act(() => { jest.advanceTimersByTime(200) })
  click('Hover member 2')
  act(() => { jest.advanceTimersByTime(250) })
  expect(screen.getByTestId('member-preview-card')).toHaveTextContent('Bob')
})

it('pins a selected member through hover-out and hovering another member', () => {
  renderCanary()
  click('Hover member 1')
  click('Select member 1')
  click('Leave node')
  fireEvent.pointerLeave(screen.getByTestId('member-preview-card'))
  act(() => { jest.advanceTimersByTime(250) })
  expect(screen.getByTestId('member-preview-card')).toHaveTextContent('Alice')

  click('Hover member 2')
  expect(screen.getByTestId('member-preview-card')).toHaveTextContent('Alice')
  expect(screen.getByTestId('member-preview-card')).not.toHaveTextContent('Bob')

  click('Select member 2')
  expect(screen.getByTestId('member-preview-card')).toHaveTextContent('Bob')
})

it.each(['Empty canvas', 'Close', 'Escape'])('clears both selection and hover via %s', (dismiss) => {
  renderCanary()
  click('Hover member 1')
  click('Select member 1')

  if (dismiss === 'Escape') fireEvent.keyDown(window, { key: 'Escape' })
  else click(dismiss)

  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()
  click('Hover member 2')
  expect(screen.getByTestId('member-preview-card')).toHaveTextContent('Bob')
})

it.each(['Select', 'Hover'])('clears a stale %s id when the loaded member list changes', (action) => {
  const { rerender } = renderCanary()
  click(`${action} member 1`)
  mockMembers = [members[1]]
  rerender(canary())
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()
  if (action === 'Select') {
    expect(screen.getByRole('group', { name: /Interactive Canary/ })).toHaveFocus()
  }
  click('Hover member 1')
  expect(screen.getByTestId('member-preview-card')).toHaveTextContent('Bob')
  click('Leave node')
  act(() => { jest.advanceTimersByTime(250) })
  mockMembers = members
  rerender(canary())
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()
})

it('keeps selection while a refreshed member list is not loaded', () => {
  const { rerender } = renderCanary()
  click('Select member 1')
  mockMembers = undefined
  rerender(canary())
  mockMembers = members
  rerender(canary())
  expect(screen.getByTestId('member-preview-card')).toHaveTextContent('Alice')
})

it.each(['wrapper', 'canvas'])('selects, wraps, announces, and clears keyboard selection from the %s', (target) => {
  renderCanary()
  const model = screen.getByRole('group', { name: /Interactive Canary/ })
  expect(model).toHaveAccessibleDescription(/arrow keys.*Escape/)
  model.focus()
  const eventTarget = target === 'wrapper' ? model : screen.getByLabelText('Canary model surface')
  click('Hover member 2')
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
  fireEvent.keyDown(eventTarget, { key: 'ArrowRight' })
  expect(screen.getByRole('region', { name: 'Alice' })).toBeInTheDocument()
  expect(screen.getByRole('status')).toHaveTextContent(`Selected member: ${ALICE}`)
  expect(model).toHaveFocus()
  fireEvent.keyDown(eventTarget, { key: 'ArrowLeft' })
  expect(screen.getByRole('region', { name: 'Bob' })).toBeInTheDocument()
  fireEvent.keyDown(eventTarget, { key: 'ArrowDown' })
  expect(screen.getByRole('region', { name: 'Alice' })).toBeInTheDocument()
  fireEvent.keyDown(eventTarget, { key: 'ArrowUp' })
  expect(screen.getByRole('status')).toHaveTextContent(BOB)
  fireEvent.keyDown(eventTarget, { key: 'Escape' })
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
  expect(model).toHaveFocus()
})

it('does not change selection when arrow keys originate in the focused preview', () => {
  renderCanary()
  click('Select member 1')
  const heading = screen.getByRole('heading', { name: 'Alice' })
  expect(heading).toHaveFocus()
  fireEvent.keyDown(heading, { key: 'ArrowRight' })
  expect(screen.getByRole('region', { name: 'Alice' })).toBeInTheDocument()
  expect(screen.getByRole('status')).toHaveTextContent(ALICE)
})

it.each(['Close', 'Escape', 'Empty canvas'])('focuses pointer selection and restores canvas focus on %s', (dismiss) => {
  renderCanary()
  click('Hover member 1')
  expect(screen.getByRole('heading', { name: 'Alice' })).not.toHaveFocus()
  click('Select member 1')
  expect(screen.getByRole('heading', { name: 'Alice' })).toHaveFocus()
  if (dismiss === 'Escape') fireEvent.keyDown(document.activeElement!, { key: 'Escape' })
  else click(dismiss)
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()
  expect(screen.getByRole('group', { name: /Interactive Canary/ })).toHaveFocus()
})

it('does not steal focus when dismissing a hover preview', () => {
  renderCanary()
  const hoverButton = screen.getByRole('button', { name: 'Hover member 1' })
  hoverButton.focus()
  fireEvent.click(hoverButton)
  fireEvent.keyDown(window, { key: 'Escape' })
  expect(hoverButton).toHaveFocus()
})

it('dismisses an unpinned hover preview with Escape', () => {
  renderCanary()
  click('Hover member 1')
  fireEvent.keyDown(window, { key: 'Escape' })
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()
})

it('opens the selected member public account details from View Profile', () => {
  renderCanary()
  click('Select member 2')
  click('View Profile')

  expect(screen.getByRole('dialog', { name: 'Account details' })).toHaveTextContent(BOB)
  expect(screen.getByRole('dialog', { name: 'Account details' })).not.toHaveTextContent(ALICE)
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()

  click('Close account details')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

it('keeps the home heading and Join Society working when WebGL fails', () => {
  mockModelError = true
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {})
  const scrollTo = jest.spyOn(window, 'scrollTo').mockImplementation(() => {})

  try {
    render(
      <MemoryRouter>
        <ThemeProvider theme={Theme}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/guide" element={<h1>Guide entry</h1>} />
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    )

    expect(screen.getByRole('img', { name: 'Kappa Sigma Mu canary' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'A NEW SOCIETY' })).toBeInTheDocument()
    click('Join Society')
    expect(screen.getByRole('heading', { name: 'Guide entry' })).toBeInTheDocument()
  } finally {
    mockModelError = false
    consoleError.mockRestore()
    scrollTo.mockRestore()
  }
})
