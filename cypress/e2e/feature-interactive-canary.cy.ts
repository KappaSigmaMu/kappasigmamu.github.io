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

const dispatchPointer = (
  win: Cypress.AUTWindow,
  type: string,
  point: CanvasPoint,
  pointerType: 'mouse' | 'touch' = 'mouse',
  requireCanvas = false,
  buttons = type === 'pointerdown' ? 1 : 0,
  pointerId = 1
) => {
  const target = win.document.elementFromPoint(point.x, point.y)
  expect(target, `element under ${type}`).not.to.equal(null)
  if (requireCanvas) {
    expect(target, 'uncovered canary node').to.equal(win.document.querySelector(CANVAS))
  }
  target!.dispatchEvent(new win.PointerEvent(type, {
    bubbles: true,
    clientX: point.x,
    clientY: point.y,
    pointerId,
    pointerType,
    isPrimary: pointerId === 1,
    button: 0,
    buttons,
  }))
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
        action(point)
      })
  })
}

const moveAway = () => withEmptyCanvasPoint((point) => {
  cy.window().then((win) => dispatchPointer(win, 'pointermove', point))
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
      const nodes = model.nodes().filter(({ x, y }) => win.document.elementFromPoint(x, y) === canvas)
      const node = nodes[(maxAttempts - remaining) % nodes.length]

      if (node) {
        const events = action === 'hover'
          ? ['pointermove']
          : ['pointermove', 'pointerdown', 'pointerup']
        cy.wrap(events, { log: false }).each((type) => {
          cy.window().then((eventWindow) => {
            // Reproject after React has had a chance to mount the hover card.
            const point = model.nodes().find(({ hash }) => hash === node.hash)!
            dispatchPointer(eventWindow, type, point, pointerType, true)
          })
        })
      }

      // A click must pin the card, not merely leave a hover preview visible.
      if (action === 'click') moveAway()
      return cy.wait(300, { log: false }).then(() => {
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

    it('selects a member with the keyboard and clears the preview with Escape', () => {
      cy.get(CANVAS, { timeout: MODEL_TIMEOUT }).should('be.visible')
      cy.window().its('__interactiveModel', { timeout: MODEL_TIMEOUT })
        .invoke<ProjectedNode[]>({ timeout: MODEL_TIMEOUT }, 'nodes')
        .should('have.length.greaterThan', 0)
      cy.get(CANARY).focus().trigger('keydown', { key: 'ArrowRight' })
      cy.get(CARD).should('be.visible')
      cy.get(CANARY).find('[role="status"]').should('contain.text', 'Selected member:')
      cy.get(CANARY).should('be.focused').trigger('keydown', { key: 'Escape' })
      cy.get(CARD).should('not.exist')
      cy.get(CANARY).should('be.focused')
    })

    it('does not select when a drag returns to its starting node', () => {
      cy.get(CANVAS, { timeout: MODEL_TIMEOUT }).should('be.visible')
      cy.window().its('__interactiveModel', { timeout: MODEL_TIMEOUT })
        .invoke<ProjectedNode[]>({ timeout: MODEL_TIMEOUT }, 'nodes')
        .should('have.length.greaterThan', 0)
      cy.window().its('__interactiveModel').then((model: { nodes: () => ProjectedNode[] }) => {
        cy.window().then((win) => {
          const canvas = win.document.querySelector(CANVAS)
          const node = model.nodes().find(({ x, y }) => win.document.elementFromPoint(x, y) === canvas)!
          expect(node, 'uncovered node').not.to.equal(undefined)
          dispatchPointer(win, 'pointerdown', node, 'touch', true)
          dispatchPointer(win, 'pointermove', { x: node.x + 40, y: node.y }, 'touch', false, 1)
          dispatchPointer(win, 'pointermove', node, 'touch', true, 1)
          dispatchPointer(win, 'pointerup', node, 'touch', true)
          dispatchPointer(win, 'click', node, 'touch', true)
        })
      })
      cy.get(CARD).should('not.exist')
    })

    it('keeps a pinned member when an empty-canvas drag returns to its start', () => {
      openMemberCard('click', 'touch')
      withEmptyCanvasPoint((point) => {
        cy.window().then((win) => {
          dispatchPointer(win, 'pointerdown', point, 'touch', true)
          dispatchPointer(win, 'pointermove', { x: point.x + 40, y: point.y }, 'touch', false, 1)
          dispatchPointer(win, 'pointermove', point, 'touch', true, 1)
          dispatchPointer(win, 'pointerup', point, 'touch', true)
        })
      })
      cy.get(CARD).should('be.visible')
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
      withEmptyCanvasPoint((point) => {
        cy.window().then((win) => {
          dispatchPointer(win, 'pointerdown', point, 'touch', true)
          const drifted = { x: point.x + 4, y: point.y }
          dispatchPointer(win, 'pointermove', drifted, 'touch', true, 1)
          dispatchPointer(win, 'pointerup', drifted, 'touch', true)
        })
      })
      cy.get(CARD).should('not.exist')
    })
  })
})
