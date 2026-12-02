const CHOPSTICKS_TASK_TIMEOUT = 30000

const openDetails = (rowPrefix: string) => {
  cy.getBySelLike(rowPrefix, { timeout: 20000 })
    .first()
    .find('[aria-label^="View account details for "]')
    .as('accountCell')
    .invoke('attr', 'aria-label')
    .then((label) => {
      const address = String(label).replace('View account details for ', '')
      cy.get('@accountCell').click()
      cy.wrap(address).as('address')
    })
}

describe('Account details offcanvas', () => {
  before(() => {
    cy.task('resetChopsticksStorage', null, { timeout: CHOPSTICKS_TASK_TIMEOUT })
  })

  beforeEach(() => {
    cy.intercept('GET', 'https://*/ipfs/**', { fixture: 'account-details/avatar.png' })
  })

  it('shows account details for a member', () => {
    cy.visit('/explore/members?rpc=ws://localhost:8000')
    cy.getBySel('members-list', { timeout: 20000 }).should('be.visible')
    openDetails('member-row-')

    cy.get('.offcanvas.show').within(() => {
      cy.contains('h3', 'Account details').should('be.visible')
      cy.get('@address').then((address) => {
        cy.contains(String(address)).should('exist')
        cy.contains('a', 'View on Subscan')
          .should('have.attr', 'href')
          .and('include', String(address))
        cy.contains('a', 'View on Subscan').should('have.attr', 'target', '_blank')
      })
      cy.get('section[aria-label="On-chain identity"]').should('be.visible')
    })
    cy.wait(600)

    cy.get('.offcanvas.show .btn-close').click()
    cy.get('.offcanvas.show').should('not.exist')
  })

  it('shows the candidate panel', () => {
    cy.visit('/explore/candidates?rpc=ws://localhost:8000')
    cy.getBySel('candidates-list', { timeout: 20000 }).should('be.visible')
    openDetails('candidate-row-')

    cy.get('.offcanvas.show').within(() => {
      cy.contains('h3', 'Candidate').should('be.visible')
      cy.contains('a', 'View on Subscan').should('be.visible')
    })
    cy.wait(600)

    cy.get('body').type('{esc}')
    cy.get('.offcanvas.show').should('not.exist')
  })

  it('shows account details for a bidder', () => {
    cy.visit('/explore/bidders?rpc=ws://localhost:8000')
    cy.getBySel('bidders-list', { timeout: 20000 }).should('be.visible')
    openDetails('bid-row-')

    cy.get('.offcanvas.show').within(() => {
      cy.contains('h3', 'Account details').should('be.visible')
      cy.get('@address').then((address) => {
        cy.contains('a', 'View on Subscan').should('have.attr', 'href').and('include', String(address))
      })
    })
    cy.wait(600)

    cy.get('.offcanvas.show .btn-close').click()
    cy.get('.offcanvas.show').should('not.exist')
  })
})
