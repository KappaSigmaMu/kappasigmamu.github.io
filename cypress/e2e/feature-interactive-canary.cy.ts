export {}

const CHOPSTICKS_TASK_TIMEOUT = 120000
const MODEL_TIMEOUT = 120000
const CANARY = '[aria-label="Interactive Canary: Kappa Sigma Mu members"]'
const CANVAS = `${CANARY} canvas`
const CARD = '[data-testid="member-preview-card"]'

type ProjectedNode = { hash: string; x: number; y: number }
type CanvasPoint = { x: number; y: number }

const RPC = Cypress.expose('chopsticks_url') || 'ws://localhost:8000'

const visitHome = () => {
  cy.visit(`/?rpc=${RPC}`)
  cy.contains('h1', /A NEW\s+SOCIETY/, { timeout: 20000 }).should('be.visible')
  cy.contains('a, button', 'Join Society').should('be.visible')
  cy.get(CANARY).should('be.visible')
}

const withEmptyCanvasPoint = (action: (point: CanvasPoint) => void) => {
  cy.get<HTMLCanvasElement>(CANVAS, { timeout: MODEL_TIMEOUT }).should('be.visible').then(($canvas) => {
    const canvas = $canvas[0]
    const pointFor = (nodes: ProjectedNode[]): CanvasPoint | undefined => {
      const rect = canvas.getBoundingClientRect()
      const uncovered = ({ x, y }: CanvasPoint) => canvas.ownerDocument.elementFromPoint(x, y) === canvas

      const corners = [
        { x: rect.left + 16, y: rect.top + 16 },
        { x: rect.right - 16, y: rect.top + 16 },
        { x: rect.left + 16, y: rect.bottom - 16 },
        { x: rect.right - 16, y: rect.bottom - 16 },
      ]
      return corners.find((point) => uncovered(point) && nodes.every((node) =>
        Math.hypot(node.x - point.x, node.y - point.y) > 60
      ))
    }

    cy.window().its('__interactiveModel', { timeout: MODEL_TIMEOUT })
      .invoke<ProjectedNode[]>({ timeout: MODEL_TIMEOUT }, 'nodes')
      .should((nodes) => {
        expect(nodes, 'projected members').to.have.length.greaterThan(0)
        expect(pointFor(nodes), 'uncovered empty canvas point').not.to.equal(undefined)
      })
      .then((nodes) => {
        const point = pointFor(nodes)!
        const rect = canvas.getBoundingClientRect()
        action({ x: point.x - rect.left, y: point.y - rect.top })
      })
  })
}

const moveAway = () => withEmptyCanvasPoint(({ x, y }) => {
  cy.get(CANARY).trigger('pointermove', x, y, {
    eventConstructor: 'PointerEvent', pointerType: 'mouse', bubbles: true, scrollBehavior: false,
  })
})

const openMemberCard = (
  action: 'hover' | 'click',
  pointerType: 'mouse' | 'touch' = 'mouse'
): Cypress.Chainable<string> => {
  cy.get(CANVAS, { timeout: MODEL_TIMEOUT }).should('be.visible')
  cy.window().its('__interactiveModel', { timeout: MODEL_TIMEOUT })
    .invoke<ProjectedNode[]>({ timeout: MODEL_TIMEOUT }, 'nodes')
    .should('have.length.greaterThan', 0)

  return cy.window().its('__interactiveModel').then((model: { nodes: () => ProjectedNode[] }) => {
    const maxAttempts = 30
    const attempt = (remaining: number): Cypress.Chainable<string> => cy.window().then((win) => {
      const canvas = win.document.querySelector<HTMLCanvasElement>(CANVAS)!
      // Canvas has no custom eventSource: R3F listens on its outer wrapper.
      const eventSource = win.document.querySelector<HTMLElement>(CANARY)!
      const nodes = model.nodes().filter(({ x, y }) => win.document.elementFromPoint(x, y) === canvas)
      const node = nodes[(maxAttempts - remaining) % nodes.length]

      if (node) {
        const events = action === 'hover'
          ? ['pointermove']
          : ['pointermove', 'pointerdown', 'pointerup', 'click']
        for (const type of events) {
          // Reproject synchronously before every event, not before queued Cypress commands.
          const point = model.nodes().find(({ hash }) => hash === node.hash)!
          eventSource.dispatchEvent(new win.PointerEvent(type, {
            bubbles: true,
            clientX: point.x,
            clientY: point.y,
            pointerId: 1,
            pointerType,
            isPrimary: true,
            button: 0,
            buttons: type === 'pointerdown' ? 1 : 0,
          }))
        }
      }

      // A click must pin the card, not merely leave a hover preview visible.
      if (action === 'click') moveAway()
      return cy.wait(100, { log: false }).then(() => {
        const card = Cypress.$(CARD, win.document)
        if (node && card.is(':visible') && card.text().includes(node.hash)) {
          return cy.wrap(node.hash, { log: false })
        }
        expect(remaining, `${action} opens the targeted member card within ${maxAttempts} attempts`)
          .to.be.greaterThan(1)
        return attempt(remaining - 1)
      })
    })

    return attempt(maxAttempts)
  })
}

const assertJoinNavigation = () => {
  cy.contains('a, button', 'Join Society').click()
  // /journey redirects to /profile in the profile-page slice.
  cy.location('pathname').should('match', /^\/(profile|guide)$/)
  cy.location('search').should((search) => {
    expect(new URLSearchParams(search).get('rpc')).to.equal(RPC)
  })
}

describe('Interactive Canary', () => {
  beforeEach(() => {
    cy.resetChopsticksStorage({ timeout: CHOPSTICKS_TASK_TIMEOUT })
    cy.intercept('GET', '**/poi.json*', { fixture: 'account-poi/poi.json' })
    cy.intercept('HEAD', 'https://*/ipfs/*/', { statusCode: 200 })
    cy.intercept('GET', 'https://*/ipfs/**', {
      fixture: 'account-poi/poi.jpg', headers: { 'content-type': 'image/jpeg' },
    })
  })

  describe('desktop', () => {
    beforeEach(() => {
      cy.viewport(1280, 720)
      visitHome()
    })

    it('opens the joining journey without losing the RPC query', () => {
      assertJoinNavigation()
    })

    it('previews on hover, pins on click, and closes the member card', () => {
      cy.get(CARD).should('not.exist')
      openMemberCard('hover')
      cy.get(CARD, { timeout: 20000 }).should('be.visible')
      moveAway()
      cy.get(CARD).should('not.exist')

      openMemberCard('click')
      cy.get(CARD).should('be.visible')
      moveAway()
      cy.get(CARD).should('be.visible')
      cy.get(CARD).contains('button', 'View Profile').should('be.visible')
      cy.get(CARD).find('button[aria-label="Close"]').click()
      cy.get(CARD).should('not.exist')
    })

    it('opens the selected member account details from View Profile', () => {
      openMemberCard('click').then((hash) => {
        cy.get(CARD).should('be.visible').contains('button', 'View Profile').click()
        cy.get('.offcanvas.show', { timeout: 10000 }).should('be.visible').within(() => {
          cy.contains('h3', 'Account details').should('be.visible')
          cy.contains(hash).should('be.visible')
        })
      })
    })
  })

  describe('mobile', () => {
    beforeEach(() => {
      cy.viewport(390, 844)
      visitHome()
    })

    it('opens the joining journey without losing the RPC query', () => {
      assertJoinNavigation()
    })

    it('shows a bottom member card on tap and dismisses it on empty canvas', () => {
      openMemberCard('click', 'touch')
      cy.get(CARD, { timeout: 20000 }).should('be.visible').and(($card) => {
        const rect = $card[0].getBoundingClientRect()
        const win = $card[0].ownerDocument.defaultView!
        expect(rect.bottom, 'card bottom').to.be.at.most(win.innerHeight)
        expect(rect.bottom, 'card near the bottom').to.be.greaterThan(win.innerHeight * 0.75)
        expect(rect.top, 'card top').to.be.at.least(0)
        expect(rect.width, 'card width').to.be.greaterThan(300)
        expect(rect.left, 'card left').to.be.at.least(0)
        expect(rect.right, 'card right').to.be.at.most(win.innerWidth)
      })
      // Recording only: keep the card on screen long enough to show up in the video.
      if (Cypress.config('video')) cy.wait(1500)
      withEmptyCanvasPoint(({ x, y }) => {
        cy.get(CANVAS).click(x, y, { scrollBehavior: false })
      })
      cy.get(CARD).should('not.exist')
    })
  })
})
