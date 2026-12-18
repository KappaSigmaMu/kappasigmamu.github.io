describe('Wiki build guard: Cyborg guide and Wiki render content', () => {
  it('renders the Cyborg guide journey', () => {
    cy.visit('/guide')

    cy.contains('h1', 'Cyborg Guide').should('be.visible')
    cy.contains('a', 'View my journey').should('have.attr', 'href', '/profile')

    const stages = ['Human', 'Bidder', 'Candidate', 'Cyborg', 'Ranked']
    const images = new Set<string>()
    const checkArtwork = (stage: string) => {
      const selector = `img[alt="${stage} journey canary"]`
      // Scroll the lazy image itself, not the heading in the adjacent column.
      cy.get(selector).then(([image]) => image.scrollIntoView({ block: 'center', behavior: 'instant' }))
      cy.get<HTMLImageElement>(selector).should('be.visible').and(([image]) => {
        expect(image.naturalWidth, `${stage} artwork`).to.be.greaterThan(0)
      }).then(([image]) => {
        images.add(image.currentSrc)
      })
    }

    cy.get('ol[aria-label="The journey"] > li').should('have.length', stages.length).each(($stop, index) => {
      cy.wrap($stop).within(() => {
        const stage = stages[index]
        checkArtwork(stage)
        cy.contains('h2', stage).should('be.visible')
        if (stage === 'Cyborg') {
          cy.get('aside').within(() => {
            checkArtwork('Defender')
            cy.contains('h2', 'Defender').should('be.visible')
          })
        }
      })
    }).then(() => expect(images.size).to.equal(stages.length + 1))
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
