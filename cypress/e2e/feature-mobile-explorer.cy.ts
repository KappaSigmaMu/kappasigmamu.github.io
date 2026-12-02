const RPC = '?rpc=ws://localhost:8000'

const assertNoHorizontalOverflow = () => {
  cy.document().should((doc) => {
    expect(doc.scrollingElement!.scrollWidth).to.be.at.most(doc.defaultView!.innerWidth)
  })
}

const viewports = [
  { name: 'Mobile', width: 390, height: 844 },
  { name: 'Tablet', width: 768, height: 1024 }
]

viewports.forEach(({ name, width, height }) => {
  describe(`${name} explorer`, () => {
    beforeEach(() => {
      cy.viewport(width, height)
      cy.intercept('GET', 'https://*/ipfs/**', { fixture: 'mobile-explorer/tattoo.png' })
    })

    it('leaves Home through the drawer and scrolls the explorer', () => {
      cy.visit(`/${RPC}`)
      cy.contains('h1', /A NEW\s+SOCIETY/, { timeout: 20000 }).should('be.visible')
      cy.contains('a, button', 'Join Society').should('be.visible')
      cy.get('body').should('have.css', 'overflow', 'hidden')
      cy.getBySel('mobile-menu-open').should('be.visible').click()
      cy.getBySel('mobile-menu').should('be.visible').and('not.have.class', 'offcanvas-toggling').within(() => {
        cy.getBySel('nav-link-home').should('be.visible')
        cy.getBySel('nav-link-explore').should('be.visible')
        cy.getBySel('nav-link-journey').should('have.attr', 'href', `/profile${RPC}`)
        cy.getBySel('mobile-settings').should('be.visible')
        cy.contains('button', 'Connect Wallet').should('be.visible')
        cy.getBySel('nav-link-explore').click()
      })
      cy.location('pathname').should('eq', '/explore')
      cy.getBySel('mobile-menu').should('not.exist')
      cy.get('.offcanvas-backdrop').should('not.exist')
      cy.contains(/round overview/i, { timeout: 20000 }).should('be.visible')
      cy.get('body').should('have.css', 'overflow', 'auto')
      cy.document().should((doc) => {
        expect(doc.scrollingElement!.scrollHeight).to.be.greaterThan(doc.defaultView!.innerHeight)
      })
      cy.scrollTo('bottom')
      cy.window().its('scrollY').should('be.greaterThan', 0)
      assertNoHorizontalOverflow()
      cy.contains('header', 'Bidders').within(() => {
        cy.contains('a', 'View all').click()
      })
      cy.location('pathname').should('eq', '/explore/bidders')
      cy.getBySel('blockchain-data', { timeout: 20000 }).should('be.visible')
      cy.getBySel('blockchain-data').should(($content) => {
        expect(
          $content.find('[data-test="bidders-list"]').length > 0 || $content.text().includes('No bids')
        ).to.be.true
      })
      cy.contains('a', 'Profile').should('have.attr', 'href', `/profile${RPC}`)
      assertNoHorizontalOverflow()
    })

    it('hands focus from the drawer to wallet selection', () => {
      cy.visit(`/welcome${RPC}`)
      cy.contains('h1', 'Welcome, Human.', { timeout: 20000 }).should('be.visible')
      cy.getBySel('mobile-menu-open').click()
      cy.getBySel('mobile-menu').should('be.visible').and('not.have.class', 'offcanvas-toggling').within(() => {
        cy.contains('button', 'Connect Wallet').click()
      })
      cy.getBySel('mobile-menu').should('not.exist')
      cy.get('.offcanvas-backdrop').should('not.exist')
      cy.getBySel('wallet-modal').closest('[role="dialog"]').should('be.visible').and(($modal) => {
        expect($modal[0].contains($modal[0].ownerDocument.activeElement)).to.be.true
      })
      cy.getBySel('wallet-modal-close').click()
      cy.getBySel('wallet-modal').should('not.exist')
    })

    it('opens member details in a panel that fits the screen', () => {
      cy.visit(`/explore/members${RPC}`)
      cy.getBySelLike('member-row-', { timeout: 20000 }).first().find('.text-truncate').first().click()
      cy.get('.offcanvas.show', { timeout: 10000 }).should('not.have.class', 'offcanvas-toggling')
      cy.get('.offcanvas.show').should(($panel) => {
        const rect = $panel[0].getBoundingClientRect()
        expect(rect.left).to.be.at.least(0)
        expect(rect.right).to.be.at.most(width)
      })
      assertNoHorizontalOverflow()
      cy.get('.offcanvas.show .btn-close').should('be.visible').click()
      cy.get('.offcanvas').should('not.exist')
      cy.get('.offcanvas-backdrop').should('not.exist')
    })

    it('shows the welcome page without horizontal overflow', () => {
      cy.visit(`/welcome${RPC}`)
      cy.contains('h1', 'Welcome, Human.', { timeout: 20000 }).should('be.visible')
      cy.contains('a', 'Begin Journey').should('be.visible')
      assertNoHorizontalOverflow()
    })
  })
})
