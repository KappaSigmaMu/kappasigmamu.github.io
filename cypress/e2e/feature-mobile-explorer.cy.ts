const RPC = '?rpc=ws://localhost:8000'

const assertNoHorizontalOverflow = () => {
  cy.document().then((doc) => {
    cy.window().then((win) => {
      expect(doc.scrollingElement!.scrollWidth).to.be.at.most(win.innerWidth)
    })
  })
}

describe('Mobile explorer', () => {
  beforeEach(() => {
    cy.viewport(390, 844)
    cy.intercept('GET', 'https://*/ipfs/**', { fixture: 'mobile-explorer/tattoo.png' })
  })

  it('navigates the explorer through the mobile drawer', () => {
    cy.visit(`/wiki${RPC}`)
    cy.get('h1, h2', { timeout: 20000 }).first().should('be.visible')
    cy.getBySel('mobile-menu-open').should('be.visible')
    assertNoHorizontalOverflow()
    cy.wait(600)

    cy.getBySel('mobile-menu-open').click()
    cy.getBySel('mobile-menu').should('be.visible').within(() => {
      cy.getBySel('nav-link-home').should('be.visible')
      cy.getBySel('nav-link-explore').should('be.visible')
      cy.getBySel('mobile-settings').should('be.visible')
      cy.contains('button', 'Connect Wallet').should('be.visible')
    })
    cy.wait(600)

    cy.getBySel('mobile-menu').within(() => {
      cy.getBySel('nav-link-explore').click()
    })
    cy.location('pathname').should('match', /^\/explore/)
    assertNoHorizontalOverflow()
    cy.contains(/round overview/i, { timeout: 20000 }).should('be.visible')
    cy.contains('header', 'Bidders').within(() => {
      cy.contains('a', 'View all').click()
    })
    cy.location('pathname').should('eq', '/explore/bidders')
    assertNoHorizontalOverflow()
    cy.wait(600)
  })

  it('opens member details in a panel that fits the screen', () => {
    cy.visit(`/explore/members${RPC}`)
    cy.getBySelLike('member-row-', { timeout: 20000 }).first().find('.text-truncate').first().click()
    cy.get('.offcanvas.show', { timeout: 10000 }).should('not.have.class', 'offcanvas-toggling')
    cy.get('.offcanvas.show').should(($panel) => {
      const rect = $panel[0].getBoundingClientRect()
      expect(rect.left).to.be.at.least(0)
      expect(rect.right).to.be.at.most(390)
    })
    cy.get('.offcanvas.show .btn-close').should('be.visible')
    cy.wait(600)
    cy.get('.offcanvas.show .btn-close').click()
    cy.get('.offcanvas.show').should('not.exist')
  })

  it('shows the welcome page without horizontal overflow', () => {
    cy.visit(`/welcome${RPC}`)
    cy.get('body').should('be.visible')
    assertNoHorizontalOverflow()
    cy.wait(600)
  })
})
