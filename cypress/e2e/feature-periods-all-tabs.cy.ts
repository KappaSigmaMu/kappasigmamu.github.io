const CHOPSTICKS_TASK_TIMEOUT = 120000
const TABS = [
  { href: '/explore/candidates', path: '/explore/candidates' },
  { href: '/explore/members', path: '/explore/members' },
  { href: '/explore/suspended', path: '/explore/suspended' },
  { href: '/explore/poi', path: '/explore/poi' },
  { href: '/explore/payouts', path: '/explore/payouts' },
]

const countdown = (title: string) =>
  cy.get(`[role="progressbar"][aria-label="${title} progress"]`, { timeout: 20000 }).invoke('attr', 'aria-valuetext')

const assertPeriodsHeader = () => {
  cy.get('section[aria-label="Society periods"]', { timeout: 20000 }).should('be.visible').within(() => {
    cy.getBySel('dashboard-round').should('contain.text', 'ROUND').and('contain.text', '6')
    cy.contains(/^(Voting|Claim) Period$/).should('be.visible')
    cy.contains('Challenge Period').should('be.visible')
    cy.contains(/\d+d \d+h \d+m \d+s remaining/).should('be.visible')
    cy.contains('a', 'Cyborg guide').should('be.visible')
  })
  countdown('Challenge Period').should('match', /\d+d \d+h \d+m \d+s remaining/)
}

describe('Society periods on every explorer tab', () => {
  beforeEach(() => {
    cy.intercept('GET', 'https://gateway.pinata.cloud/**', { fixture: 'periods-all-tabs/poi.png' })
    cy.intercept('GET', /\/ipfs\//, { fixture: 'periods-all-tabs/poi.png' })
    cy.resetChopsticksStorage({ timeout: CHOPSTICKS_TASK_TIMEOUT })
    cy.visitExplore('bidders')
    cy.getBySel('blockchain-data', { timeout: 20000 }).should('be.visible')
  })

  it('shows round, periods and countdowns above every tab', () => {
    assertPeriodsHeader()
    cy.wait(600)

    TABS.forEach(({ href, path }) => {
      cy.get(`a[href^="${href}?"]`).first().click()
      cy.location('pathname').should('match', new RegExp(`^${path}`))
      assertPeriodsHeader()
    })
    cy.wait(600)
  })

  it('opens the Cyborg guide from the periods header', () => {
    cy.get('section[aria-label="Society periods"]', { timeout: 20000 }).contains('a', 'Cyborg guide').click()
    cy.location('pathname').should('eq', '/guide')
    cy.contains('Cyborg Guide', { timeout: 20000 }).should('be.visible')
    cy.wait(600)
  })
})
