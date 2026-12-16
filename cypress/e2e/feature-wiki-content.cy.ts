describe('Wiki build guard: Cyborg guide and Wiki render content', () => {
  it('renders the Cyborg guide journey', () => {
    cy.visit('/guide')

    cy.contains('h1', 'Cyborg Guide').should('be.visible')
    cy.contains('a', 'View my journey').should('have.attr', 'href', '/profile')

    const stages = ['Human', 'Bidder', 'Candidate', 'Cyborg', 'Ranked']
    const images = new Set<string>()
    cy.get('ol[aria-label="The journey"] > li').should('have.length', stages.length).each(($stop, index) => {
      cy.wrap($stop).within(() => {
        cy.contains('h2', stages[index]).scrollIntoView({ duration: 400 }).should('be.visible')
        cy.get('section img').should('be.visible').and(($img) => {
          expect($img[0].naturalWidth).to.be.greaterThan(0)
        }).then(($img) => {
          images.add($img[0].currentSrc)
        })
      })
    }).then(() => expect(images.size).to.equal(stages.length))
    cy.contains('h2', 'Cyborg').closest('li').find('aside').should('contain', 'Defender')
    cy.contains('a', 'collect your bid reward').should('have.attr', 'href', '/explore/payouts')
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
