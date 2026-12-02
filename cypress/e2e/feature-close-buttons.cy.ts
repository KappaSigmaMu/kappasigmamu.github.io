describe('Bootstrap close buttons keep inline data URLs', () => {
  it('shows a visible, working close button on the member details panel', () => {
    cy.visit('/explore/members?rpc=ws://localhost:8000')
    cy.getBySel('members-list', { timeout: 20000 }).should('be.visible')

    cy.getBySelLike('member-row-').first()
      .find('.text-truncate')
      .first()
      .click()
    cy.get('.offcanvas.show', { timeout: 10000 }).should('be.visible')

    cy.get('.offcanvas.show .btn-close')
      .should('be.visible')
      .should(($btn) => {
        const backgroundImage = getComputedStyle($btn[0]).backgroundImage
        expect(backgroundImage).to.match(/^url\("data:image\/svg\+xml/)
        expect(backgroundImage).not.to.contain('__webpack_public_path__')
      })
    cy.wait(600)

    cy.get('.offcanvas.show .btn-close').click()
    cy.get('.offcanvas.show').should('not.exist')
    cy.wait(600)
  })
})
