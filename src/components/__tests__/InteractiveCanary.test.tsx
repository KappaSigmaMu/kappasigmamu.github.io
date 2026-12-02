import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { ThemeProvider } from 'styled-components'
import type { InteractiveModelProps } from '@/canary-component'
import { InteractiveCanary } from '@/components/InteractiveCanary'
import { LandingPage } from '@/pages/LandingPage'
import { Theme } from '@/styles/Theme'

const ALICE = '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY'
const BOB = '5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty'
let mockModelError = false

jest.mock('../../canary-component', () => ({
  defaultConfig: { canary: {} },
  InteractiveModel: ({ nodes = [], onNodeHover, onNodeSelect }: InteractiveModelProps) => {
    if (mockModelError) throw new Error('THREE.WebGLRenderer: Error creating WebGL context')
    return (
      <div>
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
      data: [
        { accountId: ALICE, member: { strikes: 2 } },
        { accountId: BOB, member: { strikes: 0 } }
      ]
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

const renderCanary = () => render(
  <MemoryRouter>
    <ThemeProvider theme={Theme}>
      <InteractiveCanary />
    </ThemeProvider>
  </MemoryRouter>
)

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

it('previews a hovered member and hides the preview on hover-out', () => {
  renderCanary()
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()

  click('Hover member 1')
  const card = screen.getByTestId('member-preview-card')
  expect(within(card).getByText('Alice')).toBeInTheDocument()
  expect(within(card).getByText('Cyborg')).toBeInTheDocument()
  expect(within(card).getByText('Strikes: 2')).toBeInTheDocument()
  expect(within(card).getByAltText(`Proof-of-Ink for ${ALICE}`)).toBeInTheDocument()

  click('Leave node')
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()
})

it('pins a selected member through hover-out and hovering another member', () => {
  renderCanary()
  click('Hover member 1')
  click('Select member 1')
  click('Leave node')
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
