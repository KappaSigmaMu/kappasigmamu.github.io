describe('Wiki build guard: Cyborg guide and Wiki render content', () => {
  it('renders the Cyborg guide journey', () => {
    cy.visit('/guide')

    cy.contains('Cyborg Guide').should('be.visible')
    cy.contains('The journey').should('be.visible')
    cy.contains('To become a Cyborg means to get a membership in the Kappa Sigma Mu Society.').should('be.visible')
    cy.wait(600)

    cy.contains('.h1', 'Bidder').scrollIntoView({ duration: 800 }).should('be.visible')
    cy.contains('Place a Bid').should('be.visible')
    cy.contains('.h1', 'Candidate').scrollIntoView({ duration: 800 }).should('be.visible')
    cy.contains('Request a Payout').scrollIntoView({ duration: 800 }).should('be.visible')
    cy.wait(600)
  })

  it('renders the wiki article from public/wiki/Cyborg-Guide.md', () => {
    cy.request('/wiki/Cyborg-Guide.md').its('body').should('contain', '# Introduction')

    cy.visit('/wiki')

    cy.contains('h1', 'Wiki').should('be.visible')
    cy.contains('h1', 'Introduction', { timeout: 10000 }).should('be.visible')
    cy.contains('Kappa Sigma Mu is a collective created using the').should('be.visible')
    cy.contains('a', 'Proof-of-Ink Rules').should('be.visible')
    cy.wait(600)

    cy.contains('h1', 'Roles').scrollIntoView({ duration: 800 }).should('be.visible')
    cy.contains('h1', 'How to Join').scrollIntoView({ duration: 800 }).should('be.visible')
    cy.contains('h1', 'FAQ').scrollIntoView({ duration: 800 }).should('be.visible')
    cy.wait(600)
  })
})
