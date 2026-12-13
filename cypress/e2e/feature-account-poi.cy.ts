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

  it('shows the selected member image and changes it when switching accounts', () => {
    cy.visitExplore('members')
    cy.getBySel('members-list', { timeout: 20000 }).should('be.visible')
    cy.wait(600)

    cy.fixture('account-poi/poi.json').then(({ folderHash }) => {
      let gatewayUrl: string
      let previousImageUrl: string

      ;[0, 1].forEach((index) => {
        cy.getBySelLike('member-row-').eq(index).invoke('attr', 'data-test').then((rowId) => {
          const accountId = String(rowId).replace('member-row-', '')
          cy.intercept('GET', `https://*/ipfs/${folderHash}/${accountId}.jpg`, {
            fixture: 'account-poi/poi.jpg',
            headers: { 'content-type': 'image/jpeg' },
          }).as(`poiImage${index}`)

          openMemberDetails(index)
          if (index === 0) {
            cy.wait('@gatewayProbe').then(({ request }) => {
              gatewayUrl = new URL(request.url).origin
            })
          }
          cy.wait(`@poiImage${index}`).then(({ request }) => {
            const imageUrl = `${gatewayUrl}/ipfs/${folderHash}/${accountId}.jpg`
            expect(request.url).to.equal(imageUrl)
            if (index > 0) expect(imageUrl).not.to.equal(previousImageUrl)
            previousImageUrl = imageUrl

            proofOfInk().contains('h4', 'Proof-of-Ink').should('be.visible')
            proofOfInk()
              .find(`img[alt="Proof-of-Ink for ${accountId}"]`, { timeout: 10000 })
              .should('be.visible')
              .and(($img) => {
                expect(($img[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0)
              })
              .and('have.attr', 'src', imageUrl)
            proofOfInk().find('a[aria-label="Open Proof-of-Ink image"]').should('have.attr', 'href', imageUrl)
          })
          cy.wait(600)
          cy.get('.offcanvas.show .btn-close').click()
          cy.get('.offcanvas.show').should('not.exist')
        })
      })
    })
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
