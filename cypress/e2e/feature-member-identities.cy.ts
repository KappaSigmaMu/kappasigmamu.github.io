// The People chain is a live remote RPC (src/helpers/peopleProviders.ts), not part of the
// Chopsticks fork, so this demo asserts the full list with addresses and never on names.
describe('Batched member identity reads', () => {
  before(() => {
    cy.task('resetChopsticksStorage', null, { timeout: 30000 })
  })

  it('loads the full members list with every identity cell rendered', () => {
    cy.visit('/explore/members?rpc=ws://localhost:8000')
    cy.getBySel('members-list', { timeout: 20000 }).should('be.visible')
    cy.getBySel('loading-spinner').should('not.exist')
    cy.wait(600)

    // The fork holds only a handful of members; read the expected count from the "Members (n/max)" tab.
    cy.contains('Members (')
      .invoke('text')
      .then((tabText) => {
        const count = parseInt(/Members \((\d+)\//.exec(tabText)![1], 10)
        expect(count).to.be.gte(1)
        cy.getBySelLike('member-row-').should('have.length', count)
      })

    cy.getBySelLike('member-row-').each(($row) => {
      const accountId = $row.attr('data-test')!.replace('member-row-', '')
      expect(accountId).to.have.length.gte(40)
      cy.wrap($row).find('svg, canvas').should('exist')
      cy.wrap($row)
        .find('.text-truncate')
        .first()
        .invoke('text')
        .should((text) => {
          const shown = text.trim()
          expect(shown).not.to.equal('')
          // Either an on-chain name or the truncated address (e.g. "HnMAUz7r2...CtMFDbam").
          if (shown.includes('...')) expect(accountId.startsWith(shown.split('...')[0])).to.equal(true)
        })
    })
    cy.wait(600)

    cy.getBySelLike('member-row-').last().scrollIntoView()
    cy.wait(600)
    cy.getBySelLike('member-row-').first().scrollIntoView()
  })
})
