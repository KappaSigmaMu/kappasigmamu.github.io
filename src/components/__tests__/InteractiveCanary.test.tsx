import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { ThemeProvider } from 'styled-components'
import type { HomeStageProps } from '@/canary-component'
import type { Anatomy } from '@/canary-component/home/anatomy'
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

const mockAnatomy: Anatomy = {
  regions: {
    forearm_outer: {
      label: 'Outer forearm',
      patches: {
        right: { a: [0, 1, 0], b: [0, 1.1, 0], r: 0.1, o: [1, 0, 0], cos: 0.4, m: 0.02 }
      }
    },
    calf: {
      label: 'Calf',
      patches: {
        left: { a: [0, 0.4, 0], b: [0, 0.5, 0], r: 0.1, o: [0, 0, -1], cos: 0.4, m: 0.02 }
      }
    }
  },
  placements: [
    {
      address: ALICE,
      region: 'forearm_outer',
      side: 'right',
      sideKnown: true,
      sideConfirmed: true,
      p: 0.85,
      lo: 0.78,
      hi: 0.92,
      alts: [],
      pLeft: 0.05,
      pos: [0.3, 1.1, 0.05],
      normal: [1, 0, 0]
    },
    {
      address: BOB,
      region: 'calf',
      side: 'left',
      sideKnown: true,
      sideConfirmed: false,
      p: 0.72,
      lo: 0.62,
      hi: 0.82,
      alts: [],
      pLeft: 0.9,
      pos: [-0.2, 0.45, -0.1],
      normal: [0, 0, -1]
    }
  ]
}

beforeEach(() => {
  mockMembers = members
  jest.useFakeTimers()
})

afterEach(() => {
  jest.useRealTimers()
})

jest.mock('../../canary-component', () => ({
  defaultConfig: { canary: {} },
  HomeStage: ({
    mode,
    nodes = [],
    placements = [],
    onNodeHover,
    onNodeSelect,
    onDavidHover,
    onDavidSelect,
    onPhaseChange,
    look,
    onAnimationsChange,
    onAnimationStateChange,
    onSlow
  }: HomeStageProps) => {
    if (mockModelError) throw new Error('THREE.WebGLRenderer: Error creating WebGL context')
    return (
      <div data-testid="mock-home-stage" data-mode={mode} data-look={JSON.stringify(look)}>
        <canvas aria-label="Canary model surface" />
        <button
          onClick={() => {
            onAnimationsChange?.(['idle', 'walk', 'hop', 'takeoff', 'flap', 'glide', 'land', 'bank_left'])
            onAnimationStateChange?.('idle')
          }}
        >
          Load rig
        </button>
        {(['takeoff', 'flap', 'land', 'idle'] as const).map((state) => (
          <button key={state} onClick={() => onAnimationStateChange?.(state)}>Rig enters {state}</button>
        ))}
        <button onClick={() => onPhaseChange?.(mode)}>Settle phase</button>
        <button onClick={() => onSlow?.(look.quality)}>Report slow</button>
        {mode !== 'david' ? (
          <>
            {nodes.map(({ hash }, index) => (
              <div key={hash}>
                <button onClick={() => onNodeHover?.(hash)}>Hover member {index + 1}</button>
                <button onClick={() => onNodeSelect?.(hash)}>Select member {index + 1}</button>
              </div>
            ))}
            <button onClick={() => onNodeHover?.(null)}>Leave node</button>
            <button onClick={() => onNodeSelect?.(null)}>Empty canvas</button>
          </>
        ) : (
          <>
            {placements.map(({ address }, index) => (
              <div key={address}>
                <button onClick={() => onDavidHover?.(address)}>Hover tattoo {index + 1}</button>
                <button onClick={() => onDavidSelect?.(address)}>Select tattoo {index + 1}</button>
              </div>
            ))}
            <button onClick={() => onDavidHover?.(null)}>Leave tattoo</button>
            <button onClick={() => onDavidSelect?.(null)}>Empty david</button>
          </>
        )}
      </div>
    )
  }
}))
jest.mock('../../chain/hooks', () => ({
  useChainQuery: () => ({ data: mockAnatomy, error: null, refetch: jest.fn() })
}))
jest.mock('../../chain/society/SocietyContext', () => ({
  useSociety: () => ({
    memberEntries: { data: mockMembers },
    suspendedMembers: { data: [] }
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

it('tunes each view through the view settings panel', () => {
  renderCanary()
  const stage = screen.getByTestId('mock-home-stage')
  const look = () => JSON.parse(stage.getAttribute('data-look') ?? '{}')
  const toggle = screen.getByTestId('view-studio-toggle')
  const panel = screen.getByTestId('view-studio-panel')

  expect(panel).not.toBeVisible()
  fireEvent.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  expect(panel).toHaveAccessibleName('3D view settings')
  expect(look()).toMatchObject({ surface: 'wireframe', animation: 'none', floor: 'water' })
  expect(screen.getByRole('radio', { name: 'Water' })).toBeChecked()
  expect(screen.getByTestId('stage-backdrop')).toHaveAttribute('data-backdrop', 'aurora')

  // Rig-backed surfaces and clips wait for the animated canary to load.
  expect(screen.getByRole('radio', { name: 'Realistic' })).toBeDisabled()
  click('Load rig')
  fireEvent.click(screen.getByRole('radio', { name: 'Realistic' }))
  fireEvent.click(screen.getByRole('radio', { name: 'Sunset' }))
  fireEvent.click(screen.getByRole('radio', { name: 'Square grid' }))
  fireEvent.click(screen.getByRole('radio', { name: 'Dusk' }))
  click('Glitch')
  expect(look()).toMatchObject({ surface: 'realistic', lighting: 'sunset', floor: 'square', glitchNonce: 1 })
  expect(screen.getByTestId('stage-backdrop')).toHaveAttribute('data-backdrop', 'dusk')

  // Moves follow the flight state: flight moves wait for a takeoff, ground moves for a landing.
  const move = (name: string) => screen.getByRole('radio', { name })
  expect(screen.getByTestId('canary-phase')).toHaveTextContent('On the ground')
  expect(move('Walk')).toBeEnabled()
  expect(move('Bank left')).toBeDisabled()
  expect(move('Glide')).toBeDisabled()
  expect(move('Land')).toBeDisabled()
  fireEvent.click(move('Takeoff'))
  click('Rig enters takeoff')
  expect(move('Walk')).toBeDisabled()
  expect(move('Glide')).toBeDisabled()
  click('Rig enters flap')
  expect(look()).toMatchObject({ animation: 'flap' })
  expect(move('Takeoff')).toBeDisabled()
  expect(move('Hop')).toBeDisabled()
  expect(move('Bank left')).toBeEnabled()
  fireEvent.click(move('Land'))
  click('Rig enters land')
  click('Rig enters idle')
  expect(look()).toMatchObject({ animation: 'idle' })
  expect(move('Hop')).toBeEnabled()
  expect(move('Flap')).toBeDisabled()

  click('Show 2D')
  expect(panel).toHaveAccessibleName('2D view settings')
  fireEvent.click(screen.getByRole('radio', { name: 'Blueprint' }))
  expect(look()).toMatchObject({ palette2d: 'blueprint' })

  click('Show David')
  expect(panel).toHaveAccessibleName('David view settings')
  click('Poke canary')
  expect(look()).toMatchObject({ pokeNonce: 1 })

  fireEvent.keyDown(panel, { key: 'Escape' })
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
})

it('keeps chosen lighting and intensity through moves, settlement and mode changes', () => {
  renderCanary()
  const stage = screen.getByTestId('mock-home-stage')
  const look = () => JSON.parse(stage.getAttribute('data-look') ?? '{}')
  const move = (name: string) => screen.getByRole('radio', { name })
  const lit = { lighting: 'sunset', lightIntensity: 1.7 }
  const base = { ...lit, davidLighting: 'noir' }

  fireEvent.click(screen.getByTestId('view-studio-toggle'))
  click('Load rig')
  fireEvent.click(screen.getByRole('radio', { name: 'Sunset' }))
  fireEvent.change(screen.getByRole('slider'), { target: { value: '1.7' } })
  expect(look()).toMatchObject({ lighting: 'sunset', lightIntensity: 1.7 })
  const marker = stage.firstElementChild

  fireEvent.click(move('Walk'))
  expect(look()).toMatchObject({ ...lit, animation: 'walk' })
  fireEvent.click(move('Takeoff'))
  click('Rig enters takeoff')
  click('Rig enters flap')
  expect(look()).toMatchObject({ ...lit, animation: 'flap' })
  fireEvent.click(move('Land'))
  click('Rig enters land')
  click('Rig enters idle')
  expect(look()).toMatchObject({ ...lit, animation: 'idle' })

  click('Show David')
  fireEvent.click(screen.getByRole('radio', { name: 'Noir' }))
  click('Settle phase')
  expect(look()).toMatchObject({ ...base, animation: 'idle' })
  click('Show 3D')
  click('Settle phase')
  expect(look()).toMatchObject({ ...base, animation: 'idle' })
  // Same stage instance throughout: nothing remounted.
  expect(screen.getByTestId('mock-home-stage')).toBe(stage)
  expect(stage.firstElementChild).toBe(marker)
})

describe('global Quality control', () => {
  const setup = () => {
    renderCanary()
    const stage = screen.getByTestId('mock-home-stage')
    const look = () => JSON.parse(stage.getAttribute('data-look') ?? '{}')
    fireEvent.click(screen.getByTestId('view-studio-toggle'))
    const quality = (name: string) =>
      within(screen.getByRole('group', { name: 'Quality' })).getByRole('radio', { name })
    return { look, quality }
  }

  it.each([
    ['3D', null],
    ['2D', 'Show 2D'],
    ['David', 'Show David']
  ])('keeps a quality picked in %s across scenes without resetting other settings', (_label, show) => {
    const { look, quality } = setup()

    click('Load rig')
    fireEvent.click(screen.getByRole('radio', { name: 'Sunset' }))
    if (show) click(show)
    fireEvent.click(quality('Low'))
    expect(look()).toMatchObject({ quality: 'low', lighting: 'sunset' })
    expect(quality('Low')).toBeChecked()

    for (const [name, mode] of [['Show 3D', '3d'], ['Show 2D', '2d'], ['Show David', 'david']]) {
      click(name)
      click('Settle phase')
      expect(screen.getByTestId('mock-home-stage')).toHaveAttribute('data-mode', mode)
      expect(look()).toMatchObject({ quality: 'low', lighting: 'sunset' })
      expect(quality('Low')).toBeChecked()
    }
  })
})

describe('low frame rate hint', () => {
  const look = () => JSON.parse(screen.getByTestId('mock-home-stage').getAttribute('data-look') ?? '{}')
  const hint = () => screen.queryByTestId('lag-hint')

  it('steps down from Max one tier per report and stays quiet at Low', () => {
    renderCanary()
    expect(hint()).not.toBeInTheDocument()

    click('Report slow')
    click('Use Medium quality')
    expect(look()).toMatchObject({ quality: 'medium' })
    expect(hint()).not.toBeInTheDocument()

    click('Report slow')
    click('Use Low quality')
    expect(look()).toMatchObject({ quality: 'low' })

    click('Report slow')
    expect(hint()).not.toBeInTheDocument()
  })

  it('yields to the open settings panel and stays away once dismissed', () => {
    renderCanary()
    const toggle = screen.getByTestId('view-studio-toggle')

    click('Report slow')
    expect(hint()).toBeInTheDocument()
    fireEvent.click(toggle)
    expect(hint()).not.toBeInTheDocument()
    fireEvent.click(toggle)
    click('Dismiss hint')
    click('Report slow')
    expect(hint()).not.toBeInTheDocument()
    expect(look()).toMatchObject({ quality: 'max' })
  })
})

it('defaults David to neon and keeps an explicit Gallery choice across revisits', () => {
  renderCanary()
  const stage = screen.getByTestId('mock-home-stage')
  const look = () => JSON.parse(stage.getAttribute('data-look') ?? '{}')

  fireEvent.click(screen.getByTestId('view-studio-toggle'))
  expect(look()).toMatchObject({ davidLighting: 'neon', lighting: 'storm' })
  click('Show David')
  expect(screen.getByRole('radio', { name: 'Neon' })).toBeChecked()
  fireEvent.click(screen.getByRole('radio', { name: 'Gallery' }))
  expect(look()).toMatchObject({ davidLighting: 'gallery', lighting: 'storm' })

  click('Show 3D')
  click('Show David')
  expect(look()).toMatchObject({ davidLighting: 'gallery', lighting: 'storm' })
  expect(screen.getByRole('radio', { name: 'Gallery' })).toBeChecked()
})

it('defaults wireframe to mirror and keeps the chosen style through surface changes', () => {
  renderCanary()
  const stage = screen.getByTestId('mock-home-stage')
  const look = () => JSON.parse(stage.getAttribute('data-look') ?? '{}')

  fireEvent.click(screen.getByTestId('view-studio-toggle'))
  click('Load rig')
  expect(look()).toMatchObject({ surface: 'wireframe', wireStyle: 'mirror' })
  expect(screen.getByRole('radio', { name: 'Mirror' })).toBeChecked()

  fireEvent.click(screen.getByRole('radio', { name: 'X-ray' }))
  expect(look()).toMatchObject({ surface: 'wireframe', wireStyle: 'xray' })

  fireEvent.click(screen.getByRole('radio', { name: 'Realistic' }))
  expect(screen.queryByRole('radio', { name: 'X-ray' })).not.toBeInTheDocument()
  expect(look()).toMatchObject({ surface: 'realistic', wireStyle: 'xray' })

  fireEvent.click(screen.getByRole('radio', { name: 'Wireframe' }))
  expect(screen.getByRole('radio', { name: 'X-ray' })).toBeChecked()
  expect(look()).toMatchObject({ surface: 'wireframe', wireStyle: 'xray' })
})

it('starts in 3d, rotates through david -> 2d -> 3d and clears open previews', () => {
  renderCanary()
  const rotateButton = screen.getByTestId('rotate-visualization-button')
  const stage = screen.getByTestId('mock-home-stage')

  expect(rotateButton).toHaveAttribute('data-mode', '3d')
  expect(stage).toHaveAttribute('data-mode', '3d')

  click('Select member 1')
  expect(screen.getByTestId('member-preview-card')).toBeInTheDocument()

  // 3D -> David
  fireEvent.click(rotateButton)
  expect(rotateButton).toHaveAttribute('data-mode', 'david')
  expect(stage).toHaveAttribute('data-mode', 'david')
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'About this view' })).not.toBeInTheDocument()
  click('Settle phase')
  const legendToggle = screen.getByRole('button', { name: 'About this view' })
  expect(screen.queryByText('Placement confidence')).not.toBeInTheDocument()

  // The legend opens on hover, focus or click and closes on Escape
  fireEvent.pointerEnter(legendToggle)
  expect(screen.getByText('Placement confidence')).toBeInTheDocument()
  expect(screen.getByText('low')).toBeInTheDocument()
  expect(screen.getByText('high')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'David, Scan the World' }))
    .toHaveAttribute('href', 'https://commons.wikimedia.org/wiki/File:David_(Michelangelo).stl')
  expect(screen.getByRole('link', { name: 'CC BY-SA 4.0' }))
    .toHaveAttribute('href', 'https://creativecommons.org/licenses/by-sa/4.0/')
  expect(legendToggle).toHaveAttribute('aria-expanded', 'true')
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(legendToggle).toHaveAttribute('aria-expanded', 'false')
  expect(legendToggle).toHaveFocus()
  fireEvent.pointerLeave(legendToggle)

  fireEvent.blur(legendToggle)
  fireEvent.focus(legendToggle)
  expect(legendToggle).toHaveAttribute('aria-expanded', 'true')
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(legendToggle).toHaveAttribute('aria-expanded', 'false')

  fireEvent.click(legendToggle)
  expect(legendToggle).toHaveAttribute('aria-expanded', 'true')
  fireEvent.blur(legendToggle, { relatedTarget: rotateButton })
  expect(legendToggle).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(legendToggle)
  expect(legendToggle).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByText('Placement confidence')).toBeInTheDocument()
  fireEvent.pointerDown(document.body)
  expect(legendToggle).toHaveAttribute('aria-expanded', 'false')

  // David tattoo interaction opens AnatomyCard and AccountDetailsOffcanvas
  click('Select tattoo 1')
  const anatomyCard = screen.getByTestId('anatomy-card')
  expect(within(anatomyCard).getByText('Alice')).toBeInTheDocument()
  expect(within(anatomyCard).getByText(/Outer forearm/)).toBeInTheDocument()

  click('View Profile')
  expect(screen.getByRole('dialog', { name: 'Account details' })).toHaveTextContent(ALICE)
  click('Close account details')

  // David -> 2D
  fireEvent.click(rotateButton)
  expect(rotateButton).toHaveAttribute('data-mode', '2d')
  expect(stage).toHaveAttribute('data-mode', '2d')
  click('Settle phase')
  expect(screen.queryByRole('button', { name: 'About this view' })).not.toBeInTheDocument()
  expect(screen.queryByText('Placement confidence')).not.toBeInTheDocument()

  // 2D -> back to 3D
  fireEvent.click(rotateButton)
  expect(rotateButton).toHaveAttribute('data-mode', '3d')
  expect(stage).toHaveAttribute('data-mode', '3d')
})

it('goes back from 3D to 2D and jumps to any mode from the mode buttons', () => {
  renderCanary()
  const rotateButton = screen.getByTestId('rotate-visualization-button')
  const stage = screen.getByTestId('mock-home-stage')

  expect(stage).toHaveAttribute('data-mode', '3d')
  expect(screen.getByRole('button', { name: 'Show 3D' })).toHaveAttribute('aria-pressed', 'true')

  click('Select member 1')
  click('Show 2D')
  expect(stage).toHaveAttribute('data-mode', '2d')
  expect(rotateButton).toHaveAttribute('data-mode', '2d')
  expect(screen.queryByTestId('member-preview-card')).not.toBeInTheDocument()

  click('Show David')
  expect(stage).toHaveAttribute('data-mode', 'david')
  click('Show 3D')
  expect(stage).toHaveAttribute('data-mode', '3d')
})

it('steps through David tattoo placements with keyboard arrow keys', () => {
  renderCanary()
  click('Show David')

  const model = screen.getByRole('group', { name: /Interactive Canary/ })
  model.focus()
  fireEvent.keyDown(model, { key: 'ArrowRight' })
  expect(screen.getByTestId('anatomy-card')).toHaveTextContent('Outer forearm')
  expect(screen.getByRole('status')).toHaveTextContent(`Selected tattoo of ${ALICE}: Outer forearm`)

  fireEvent.keyDown(model, { key: 'ArrowRight' })
  expect(screen.getByTestId('anatomy-card')).toHaveTextContent('Calf')
  fireEvent.keyDown(model, { key: 'Escape' })
  expect(screen.queryByTestId('anatomy-card')).not.toBeInTheDocument()
})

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
