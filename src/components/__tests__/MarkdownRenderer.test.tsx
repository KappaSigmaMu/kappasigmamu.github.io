import { render, screen } from '@testing-library/react'
import { MarkdownRenderer } from '../MarkdownRenderer'

describe('MarkdownRenderer', () => {
  it('renders markdown links inside an HTML summary without losing its markup', () => {
    const { container } = render(<MarkdownRenderer markdownText={
      '<details><summary><b>Read [the guide](https://kusama.network/)</b></summary>More information</details>'
    } />)
    const link = screen.getByRole('link', { name: 'the guide' })
    expect(link).toHaveAttribute('href', 'https://kusama.network/')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(container.querySelector('summary b')).toContainElement(link)
    expect(container.querySelector('details')).not.toHaveAttribute('open')
  })

  it.each([
    'javascript:alert%281%29',
    'JaVaScRiPt:alert%281%29',
    ' \tjavascript:alert%281%29 \t',
    '<java\tscript:alert%281%29>',
    'data:text/html,unsafe',
    'DaTa:text/html,unsafe',
    ' \tdata:text/html,unsafe \t',
    '<da\tta:text/html,unsafe>',
    'vbscript:msgbox%281%29',
    'VbScRiPt:msgbox%281%29',
    ' \tvbscript:msgbox%281%29 \t',
    '<vb\tscript:msgbox%281%29>',
    'ftp://example.com/file'
  ])('renders a summary link to %s as plain text', (href) => {
    const { container } = render(<MarkdownRenderer markdownText={
      `<details><summary>[Run](${href})</summary></details>`
    } />)
    expect(container.querySelector('summary')).toHaveTextContent(/^Run$/)
    expect(container.querySelector('a')).not.toBeInTheDocument()
  })

  it.each([
    ['http://example.com/', true],
    ['https://example.com/', true],
    ['//example.com/', true],
    ['mailto:hello@example.com', false],
    ['/guide', false],
    ['guide', false],
    ['./guide', false],
    ['../guide', false],
    ['#guide', false],
    ['?page=guide', false]
  ])('preserves the safe summary link %s', (href, external) => {
    render(<MarkdownRenderer markdownText={
      `<details><summary>[Guide](${href})</summary></details>`
    } />)
    const link = screen.getByRole('link', { name: 'Guide' })
    expect(link).toHaveAttribute('href', href)
    if (external) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    } else {
      expect(link).not.toHaveAttribute('target')
      expect(link).not.toHaveAttribute('rel')
    }
  })

  it('resolves summary references using the current document definitions', () => {
    const summary = '<details><summary>[Guide][guide]</summary></details>'
    const { container, rerender } = render(<MarkdownRenderer markdownText={
      `${summary}\n\n[guide]: https://kusama.network/ "Network guide"`
    } />)
    const link = screen.getByRole('link', { name: 'Guide' })
    expect(container.querySelector('summary')).toContainElement(link)
    expect(link).toHaveAttribute('href', 'https://kusama.network/')
    expect(link).toHaveAttribute('title', 'Network guide')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')

    rerender(<MarkdownRenderer markdownText={`${summary}\n\n[guide]: /guide`} />)
    expect(screen.getByRole('link', { name: 'Guide' })).toHaveAttribute('href', '/guide')
    expect(screen.getByRole('link', { name: 'Guide' })).not.toHaveAttribute('target')
    rerender(<MarkdownRenderer markdownText={summary} />)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(container.querySelector('summary')).toHaveTextContent('[Guide][guide]')
  })

  it('renders links in collapsed summary content without requiring blank lines', () => {
    const { container } = render(<MarkdownRenderer markdownText={
      '<details><summary>Resources</summary>Read [the network](https://kusama.network/) and `sample`.</details>'
    } />)
    const link = container.querySelector('details > a')
    expect(link).toHaveAttribute('href', 'https://kusama.network/')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(container.querySelector('details code')).toHaveTextContent('sample')
  })

  it('keeps summary anchors in the same tab and matches heading IDs', () => {
    const { container } = render(<MarkdownRenderer markdownText={
      '- [Proof of Ink](#proof-of-ink)\n\n# Proof of Ink\n\n' +
      '<details><summary>[Rules](/explore/poi/rules)</summary></details>'
    } />)
    const anchor = screen.getByRole('link', { name: 'Proof of Ink' })
    expect(anchor).toHaveAttribute('href', '#proof-of-ink')
    expect(anchor).not.toHaveAttribute('target')
    expect(container.querySelector('#proof-of-ink')).toHaveTextContent('Proof of Ink')
    expect(screen.getByRole('link', { name: 'Rules' })).toHaveAttribute('href', '/explore/poi/rules')
    expect(screen.getByRole('link', { name: 'Rules' })).not.toHaveAttribute('target')
  })

  it('opens ordinary external markdown links safely and updates changed content', () => {
    const { rerender } = render(<MarkdownRenderer markdownText="[Network](//kusama.network/)" />)
    expect(screen.getByRole('link', { name: 'Network' })).toHaveAttribute('rel', 'noopener noreferrer')
    rerender(<MarkdownRenderer markdownText="[Email](mailto:hello@example.com)" />)
    expect(screen.queryByRole('link', { name: 'Network' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', 'mailto:hello@example.com')
    expect(screen.getByRole('link', { name: 'Email' })).not.toHaveAttribute('target')
  })
})
