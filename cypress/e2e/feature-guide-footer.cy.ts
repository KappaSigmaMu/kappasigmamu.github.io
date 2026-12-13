describe('Cyborg guide footer', () => {
  const groups = [
    {
      title: 'About',
      links: [
        {
          label: 'Become a Cyborg',
          href: '/wiki'
        },
        { label: 'Kusama Network', href: 'https://kusama.network/' }
      ]
    },
    {
      title: 'Community',
      links: [
        {
          label: 'Cyborg Lounge',
          href: 'https://matrix.to/#/!BUmiAAnAYSRGarqwOt:matrix.parity.io?via=matrix.parity.io'
        },
        { label: 'Subsocial', href: 'https://docs.subsocial.network/' },
        { label: 'The Third Generation', href: 'https://www.youtube.com/watch?v=-JfQ2vCipWU' }
      ]
    },
    {
      title: 'Development',
      links: [
        { label: 'GitHub', href: 'https://github.com/KappaSigmaMu/kappasigmamu.github.io' },
        {
          label: 'Brand Guide (Google Drive)',
          href: 'https://drive.google.com/drive/u/1/folders/1ReG63yRvPgIRRyryDTbrACHELcZoMkA3'
        },
        {
          label: 'Brand Guide (IPFS)',
          href: 'https://gateway.pinata.cloud/ipfs/QmdPbLxVDZAWyt3w8tpaa92CC3dkMTVfCvV8K9ZYkiSUBh'
        }
      ]
    }
  ]

  it('shows the three resource groups with their links in new tabs', () => {
    cy.visit('/guide')
    cy.get('body').should('be.visible')
    cy.wait(600)

    cy.get('footer[aria-label="Cyborg guide resources"]').as('footer')
    cy.get('@footer').scrollIntoView({ duration: 2000 }).should('be.visible')
    cy.wait(600)

    cy.get('@footer').find('a').should('have.length', 8)

    groups.forEach(({ title, links }) => {
      cy.get('@footer').contains('h2', title).should('be.visible')
      links.forEach(({ label, href }) => {
        cy.get('@footer')
          .contains('a', label)
          .should('be.visible')
          .and('have.attr', 'href', href)
          .and('have.attr', 'target', '_blank')
          .and('have.attr', 'rel')
          .and('match', /noopener|noreferrer/)
      })
    })

    cy.get('@footer').contains('a', 'Brand Guide (IPFS)').focus()
    cy.wait(600)
  })

  it('keeps every resource group reachable without horizontal overflow on mobile', () => {
    cy.viewport(390, 844)
    cy.visit('/guide')
    cy.get('footer[aria-label="Cyborg guide resources"]').as('footer')
    cy.get('@footer').find('a').should('have.length', 8)

    groups.forEach(({ title, links }) => {
      cy.get('@footer').contains('h2', title).scrollIntoView().should('be.visible')
      links.forEach(({ label, href }) => {
        cy.get('@footer')
          .contains('a', label)
          .scrollIntoView()
          .should('be.visible')
          .and('have.attr', 'href', href)
        cy.get('@footer').contains('a', label).focus().should('be.focused')
      })
    })

    cy.document().should((doc) => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth)
    })
  })
})
