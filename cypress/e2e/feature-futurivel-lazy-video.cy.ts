describe('Futurível page lazy-loads the Google Drive video', () => {
  const videoSelector = 'iframe[src*="drive.google.com"]'

  beforeEach(() => {
    cy.intercept('https://drive.google.com/**', {
      statusCode: 200,
      headers: { 'content-type': 'text/html' },
      body: '<html><body style="margin:0;background:#111;color:#fff;font:20px sans-serif;display:flex;align-items:center;justify-content:center;height:100vh">Making-of video (stub)</body></html>',
      delay: 3000
    }).as('driveVideo')
  })

  it('loads the page fast and requests the video only after scrolling to it', () => {
    cy.visit('/futurivel', { timeout: 5000 })

    cy.contains('Gil Futurível').should('be.visible')
    cy.window().its('document.readyState').should('equal', 'complete')
    cy.wait(600)

    cy.get(videoSelector).should('have.attr', 'loading', 'lazy')
    cy.get('@driveVideo.all').should('have.length', 0)
    cy.wait(600)

    cy.get(videoSelector).then(($iframe) => {
      $iframe[0].scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
    cy.get(videoSelector, { timeout: 10000 }).should(($iframe) => {
      const { top, bottom } = $iframe[0].getBoundingClientRect()
      const viewportHeight = $iframe[0].ownerDocument.defaultView!.innerHeight
      expect(top, 'iframe top').to.be.lessThan(viewportHeight)
      expect(bottom, 'iframe bottom').to.be.greaterThan(0)
    })
    cy.wait('@driveVideo', { timeout: 10000 })
    cy.get(videoSelector).should('be.visible')
    cy.wait(600)
  })
})
