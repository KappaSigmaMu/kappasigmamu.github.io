import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ThemeProvider } from 'styled-components'
import { CyborgGuidePage } from '../CyborgGuidePage'
import { Theme } from '@/styles/Theme'

it('offers the guide resources in new tabs in the three footer groups', () => {
  render(
    <ThemeProvider theme={Theme}>
      <MemoryRouter><CyborgGuidePage /></MemoryRouter>
    </ThemeProvider>
  )
  const footer = within(screen.getByRole('contentinfo', { name: 'Cyborg guide resources' }))
  for (const group of ['About', 'Community', 'Development']) {
    expect(footer.getByRole('heading', { name: group })).toBeInTheDocument()
  }
  expect(footer.getByRole('link', { name: 'Become a Cyborg' })).toHaveAttribute('href', '/wiki')
  expect(footer.getByRole('link', { name: 'Subsocial' })).toHaveAttribute(
    'href', 'https://docs.subsocial.network/'
  )
  expect(footer.getByRole('link', { name: 'Cyborg Lounge' })).toHaveAttribute(
    'href', 'https://matrix.to/#/!BUmiAAnAYSRGarqwOt:matrix.parity.io?via=matrix.parity.io'
  )
  expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href', 'https://github.com/KappaSigmaMu/kappasigmamu.github.io'
  )
  expect(footer.getByRole('link', { name: 'Brand Guide (Google Drive)' })).toHaveAttribute(
    'href', 'https://drive.google.com/drive/u/1/folders/1ReG63yRvPgIRRyryDTbrACHELcZoMkA3'
  )
  expect(footer.getByRole('link', { name: 'Brand Guide (IPFS)' })).toHaveAttribute(
    'href', 'https://gateway.pinata.cloud/ipfs/QmdPbLxVDZAWyt3w8tpaa92CC3dkMTVfCvV8K9ZYkiSUBh'
  )
  for (const link of footer.getAllByRole('link')) {
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  }
})
