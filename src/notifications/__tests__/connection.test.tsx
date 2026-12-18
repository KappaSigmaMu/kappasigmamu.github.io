import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { type ConnectionPhase, useConnectionNotice } from '../connection'
import { NotificationCenter } from '../NotificationCenter'
import { notify } from '../store'
import { Theme } from '@/styles/Theme'

const Notices = ({ phase }: { phase: ConnectionPhase }) => {
  useConnectionNotice({ phase, provider: 'wss://rpc.test' })
  return <ThemeProvider theme={Theme}><NotificationCenter /></ThemeProvider>
}

const panel = () => screen.queryByRole('region', { name: 'Notifications' })

beforeEach(() => {
  jest.useFakeTimers()
  notify.reset()
})

afterEach(() => {
  jest.useRealTimers()
})

it('stays quiet on first load but shows a retry even before the first error grace period expires', () => {
  const { rerender } = render(<Notices phase="connecting" />)
  act(() => jest.advanceTimersByTime(10000))
  expect(panel()).not.toBeInTheDocument()
  rerender(<Notices phase="offline" />)
  expect(panel()).not.toBeInTheDocument()
  rerender(<Notices phase="connecting" />)
  expect(panel()).toHaveTextContent('Reconnecting…')
  fireEvent.pointerDown(document.body)
  act(() => jest.advanceTimersByTime(10000))
  expect(panel()).toHaveTextContent('Reconnecting…')

  rerender(<Notices phase="offline" />)
  fireEvent.pointerDown(screen.getByRole('region', { name: 'Notifications' }))
  act(() => jest.advanceTimersByTime(10000))
  expect(panel()).toHaveTextContent("Can't reach Kusama")
  rerender(<Notices phase="ready" />)
  expect(panel()).toHaveTextContent('Back online')
  act(() => jest.advanceTimersByTime(6000))
  expect(panel()).not.toBeInTheDocument()
})

it('shows a direct reconnect after a working connection and allows explicit dismissal', () => {
  const { rerender } = render(<Notices phase="ready" />)
  rerender(<Notices phase="connecting" />)
  const messages = within(screen.getByRole('region', { name: 'Notifications' }))
  expect(messages.getByText('Reconnecting…')).toBeVisible()
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(panel()).not.toBeInTheDocument()
})
