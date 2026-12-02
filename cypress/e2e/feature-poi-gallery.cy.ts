const FOLDER_HASH = 'QmVCXLHShP6NURcHTmHyhvELy2qvWcEjqmMoFMSdHwsg7Y'
const GALLERY_IMAGE = `img[src*="/ipfs/${FOLDER_HASH}/"]`

const stubGateway = (state: { up: boolean }) => {
  cy.intercept({ url: /\/ipfs\/.*/ }, (req) => {
    if (!state.up) {
      req.reply({ statusCode: 429, body: 'Too Many Requests' })
    } else if (req.method === 'HEAD' || req.url.endsWith('/')) {
      req.reply({ statusCode: 200, body: '' })
    } else {
      req.reply({ statusCode: 200, fixture: 'poi-gallery/member.jpg', headers: { 'content-type': 'image/jpeg' } })
    }
  }).as('gateway')
}

const assertImagesRendered = () => {
  cy.get(GALLERY_IMAGE, { timeout: 30000 })
    .should('have.length.greaterThan', 0)
    .first()
    .should('be.visible')
    .and(($img) => {
      expect(($img[0] as HTMLImageElement).naturalWidth).to.be.greaterThan(0)
    })
}

describe('Proof-of-Ink gallery from public IPFS gateway', () => {
  it('shows member photos loaded from the folder CID in poi.json', () => {
    const state = { up: true }
    stubGateway(state)
    cy.visitExplore('poi/gallery')
    cy.contains('h1', 'Proof-of-Ink Gallery').should('be.visible')
    assertImagesRendered()
    cy.wait(600)
  })

  it('shows an unavailable notice when the gateway fails and recovers on retry', () => {
    const state = { up: false }
    stubGateway(state)
    cy.visitExplore('poi/gallery')
    cy.contains(
      'The Proof-of-Ink gallery is temporarily unavailable. Your membership is not affected.',
      { timeout: 20000 }
    ).should('be.visible')
    cy.get(GALLERY_IMAGE).should('not.exist')
    cy.wait(600)
    cy.then(() => {
      state.up = true
    })
    cy.contains('button', 'Retry gallery').should('be.visible').click()
    cy.contains('The Proof-of-Ink gallery is temporarily unavailable').should('not.exist')
    assertImagesRendered()
    cy.wait(600)
  })

  it('explains manual submission without a browser upload control', () => {
    cy.visitExplore('poi/submit')
    cy.contains('h1', 'Submit Proof-of-Ink').should('be.visible')
    cy.contains('Direct photo and video uploads are not available yet').should('be.visible')
    cy.contains('h2', 'How to submit now').should('be.visible')
    cy.contains('a', 'Proof-of-Ink rules').should('be.visible')
    cy.contains('button', 'Upload Proof-of-Ink').should('be.disabled')
    cy.get('input[type="file"]').should('not.exist')
    cy.wait(600)
  })
})
