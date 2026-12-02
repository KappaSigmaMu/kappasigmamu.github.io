const openMemberDetails = (index: number) => {
  cy.getBySelLike('member-row-').eq(index)
    .find('.text-truncate')
    .first()
    .click()
  cy.get('.offcanvas.show', { timeout: 10000 }).should('be.visible')
}

const proofOfInk = () => cy.get('.offcanvas.show section[aria-label="Proof-of-Ink"]')

describe('Account details Proof-of-Ink', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/poi.json', { fixture: 'account-poi/poi.json' }).as('poiManifest')
    cy.intercept('HEAD', 'https://*/ipfs/*/', { statusCode: 200 }).as('gatewayProbe')
  })

  it('shows the member Proof-of-Ink image in the details panel', () => {
    cy.intercept('GET', 'https://*/ipfs/*/*.jpg', {
      fixture: 'account-poi/poi.jpg',
      headers: { 'content-type': 'image/jpeg' },
    }).as('poiImage')
    cy.visitExplore('members')
    cy.getBySel('members-list', { timeout: 20000 }).should('be.visible')
    cy.wait(600)

    openMemberDetails(0)
    cy.wait('@poiImage')
    proofOfInk().contains('h4', 'Proof-of-Ink').should('be.visible')
    proofOfInk()
      .find('img[alt^="Proof-of-Ink for "]', { timeout: 10000 })
      .should('be.visible')
      .and(($img) => {
        expect(($img[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0)
      })
    proofOfInk().find('a[aria-label="Open Proof-of-Ink image"]').should('have.attr', 'href').and('match', /\/ipfs\/Qm\w+\/\w+\.jpg$/)
    cy.wait(600)
  })

  it('shows an unavailable state when the image cannot load', () => {
    cy.intercept('GET', 'https://*/ipfs/*/*.jpg', { statusCode: 404, body: '' }).as('poiImage')
    cy.visitExplore('members')
    cy.getBySel('members-list', { timeout: 20000 }).should('be.visible')

    openMemberDetails(1)
    cy.wait('@poiImage')
    proofOfInk().contains('Proof-of-Ink unavailable for this account.', { timeout: 10000 }).should('be.visible')
    proofOfInk().find('img').should('not.exist')
    cy.wait(600)
  })
})
