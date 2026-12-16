import { InjectedAccountWitMnemonic } from '@chainsafe/cypress-polkadot-wallet/dist/types'

const RPC = 'rpc=ws://localhost:8000'

const currentStep = () => cy.get('button[aria-current="step"]', { timeout: 20000 })
const action = (label: string) => cy.get('[aria-labelledby="profile-actions-title"]').contains('a, button', label)

describe('Profile Page', () => {
  let testAccounts: InjectedAccountWitMnemonic[]

  before(() => {
    cy.fixture('accounts').then((accounts) => {
      testAccounts = Object.values(accounts).map((acc: any) => ({
        address: acc.address,
        name: acc.name,
        type: acc.type,
        mnemonic: acc.mnemonic,
      }))
    })
  })

  it('shows the journey without a wallet and for a human, with level navigation', () => {
    cy.visit(`/profile?${RPC}`)
    cy.initWallet(testAccounts, Cypress.expose('app_name'))

    cy.contains('h1', 'Profile').should('be.visible')
    cy.contains('Connect a wallet to see your status').should('be.visible')
    cy.contains('No wallet connected').should('be.visible')
    cy.get('button[aria-current="step"]').should('not.exist')
    action('Submit a Bid').should('be.disabled')
    cy.wait(600)

    cy.connectWallet('Dave')
    cy.verifyAccountLevel('Human')
    currentStep().should('contain', 'Human').and('contain', 'You are here')
    action('Submit a Bid').should('match', 'a').and('have.attr', 'href').and('include', '/explore/bidders')
    cy.contains('button', 'Previous level').should('be.disabled')
    cy.wait(600)

    cy.contains('button', 'Next level').click()
    cy.get('button[aria-pressed="true"]').should('contain', 'Bidder')
    cy.contains('Previewing this stage').should('be.visible')
    action('Remove Bid').should('be.disabled')
    cy.contains('button', 'Back to my level').click()
    cy.get('button[aria-pressed="true"]').should('contain', 'Human')
  })

  it('shows member and defender actions', () => {
    cy.visit(`/profile?${RPC}`)
    cy.initWallet(testAccounts, Cypress.expose('app_name'))

    cy.connectWallet('Ferdie')
    cy.verifyAccountLevel('Cyborg')
    currentStep().should('contain', 'Ranked').and('contain', 'Step 5').and('contain', 'You are here')
    action('Vouch for someone').should('match', 'a')
    action('View Payouts').should('match', 'a')
    cy.contains('a', 'Learn More').click()
    cy.get('section[aria-current="step"]').should('contain', 'Ranked').find('[data-waypoint="ranked"]')
      .should('have.attr', 'data-current', 'true')
    cy.contains('a', 'View my journey').click()

    cy.connectWallet('Eve')
    currentStep().should('contain', 'Defender').and('contain', 'You are here')
    action('Vouch for someone').should('match', 'a')
    action('Submit Proof of Ink').should('match', 'a')
    cy.contains('button', 'Previous level').click()
    cy.get('button[aria-pressed="true"]').should('contain', 'Cyborg')
    action('Vouch for someone').should('be.disabled')
    cy.contains('button', 'Next level').click()
    cy.get('button[aria-pressed="true"]').should('contain', 'Ranked')
    cy.contains('button', 'Next level').should('be.disabled')
    currentStep().should('contain', 'Defender')
    cy.contains('a', 'Learn More').click()
    cy.get('aside[aria-current="step"]').should('contain', 'Defender').closest('section').within(() => {
      cy.get('[data-waypoint="defender"]').should('have.attr', 'data-current', 'true')
      cy.get('[data-waypoint="cyborg"]').should('have.attr', 'data-current', 'false')
    })
  })

  it('redirects /journey to /profile keeping the query', () => {
    cy.visit(`/journey?claim=true&${RPC}`)
    cy.location('pathname').should('eq', '/profile')
    cy.location('search').should('include', 'claim=true')
    cy.contains('h1', 'Profile').should('be.visible')
    cy.wait(600)
  })
})
