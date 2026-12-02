describe('Member thumbnails', () => {
  beforeEach(() => {
    // First account requested gets the image, every later account gets a 404; answers stay stable per account
    const outcomes = new Map<string, boolean>()
    cy.intercept('GET', '**/poi.json*', { fixture: 'member-thumbnails/poi.json' }).as('poiSource')
    cy.intercept('GET', '**/ipfs/**/*.jpg', (req) => {
      const accountId = req.url.split('/').pop()!.replace('.jpg', '')
      if (!outcomes.has(accountId)) outcomes.set(accountId, outcomes.size === 0)
      if (outcomes.get(accountId)) {
        req.reply({ fixture: 'member-thumbnails/poi.png,null', headers: { 'content-type': 'image/png' } })
      } else {
        req.reply({ statusCode: 404, body: '' })
      }
    }).as('poiImage')
  })

  it('shows PoI thumbnails with identicon fallbacks and opens details from the keyboard', () => {
    cy.visit('/explore/members?rpc=ws://localhost:8000')
    cy.getBySel('members-list', { timeout: 20000 }).should('be.visible')
    cy.getBySelLike('member-row-', { timeout: 20000 }).should('have.length.gte', 2)
    cy.wait('@poiSource')

    // Bring each lazy thumbnail into view and wait for its image or fallback.
    cy.getBySelLike('member-row-').each(($row) => {
      cy.wrap($row).scrollIntoView()
      cy.wrap($row, { timeout: 15000 }).should(($visibleRow) => {
        const img = $visibleRow[0].querySelector<HTMLImageElement>('button img[alt^="Proof-of-Ink for"]')
        const loaded = img !== null && img.complete && img.naturalWidth > 0
        const fallback = $visibleRow.find('button [title="Proof-of-Ink unavailable"]')
        expect(loaded || fallback.length === 1, 'thumbnail loaded or identicon fallback').to.equal(true)
      })
    })

    cy.getBySelLike('member-row-', { timeout: 15000 }).should(($rows) => {
      const loaded = $rows.toArray().filter((row) => {
        const img = row.querySelector<HTMLImageElement>('button img[alt^="Proof-of-Ink for"]')
        return img !== null && img.complete && img.naturalWidth > 0
      })
      const fallbacks = $rows.find('button [title="Proof-of-Ink unavailable"]')
      expect(loaded, 'rows with a loaded thumbnail').to.have.length(1)
      expect(fallbacks, 'rows with the identicon fallback').to.have.length($rows.length - 1)
    })
    cy.wait(600)

    cy.getBySelLike('member-row-').then(($rows) => {
      const row = $rows.toArray().find((el) => el.querySelector('button img[alt^="Proof-of-Ink for"]'))!
      const target = row.getAttribute('data-test')!.replace('member-row-', '')

      cy.get(`[role="button"][aria-label="View account details for ${target}"]`).focus()
      cy.focused().should('have.attr', 'aria-label', `View account details for ${target}`)
      cy.wait(600)
      cy.focused().type('{enter}')

      cy.get('.offcanvas.show[role="dialog"]', { timeout: 10000 })
        .should('be.visible')
        .and('contain.text', 'Account details')
        .find(`img[alt="Proof-of-Ink for ${target}"]`)
        .should('be.visible')
      cy.wait(600)
    })
  })
})
