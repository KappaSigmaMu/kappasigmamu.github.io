import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { ThemeProvider } from 'styled-components'
import { LandingPage } from '../LandingPage'
import { Theme } from '@/styles/Theme'

jest.mock('../../components/InteractiveCanary', () => ({
  InteractiveCanary: () => <div aria-label="Interactive Canary: Kappa Sigma Mu members" />
}))

const Guide = () => {
  const { search } = useLocation()
  return <output aria-label="Guide query">{search}</output>
}

it('shows the compact society introduction and joins through the guide with the RPC query preserved', () => {
  const scrollTo = jest.spyOn(window, 'scrollTo').mockImplementation(() => {})
  render(
    <MemoryRouter initialEntries={['/?rpc=ws%3A%2F%2Flocalhost%3A8000']}>
      <ThemeProvider theme={Theme}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/guide" element={<Guide />} />
        </Routes>
      </ThemeProvider>
    </MemoryRouter>
  )

  expect(screen.getByRole('heading', { level: 1, name: 'A NEW SOCIETY' })).toBeInTheDocument()
  expect(screen.getByText('Explore our project and be part of this revolution')).toBeInTheDocument()
  expect(screen.getByLabelText('Interactive Canary: Kappa Sigma Mu members')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Join Society' }))
  expect(screen.getByLabelText('Guide query')).toHaveTextContent('?rpc=ws%3A%2F%2Flocalhost%3A8000')

  scrollTo.mockRestore()
})
