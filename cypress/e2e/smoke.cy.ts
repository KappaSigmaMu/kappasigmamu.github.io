describe('Primary Routes Smoke Tests', () => {
  const primaryRoutes: { path: string; name: string; assertContent: () => void }[] = [
    {
      path: '/',
      name: 'Landing Page',
      assertContent: () => {
        cy.get('h1').should('be.visible')
        cy.get('img[alt="Kappa Sigma Mu Title"]').should('be.visible')
      }
    },
    {
      path: '/welcome',
      name: 'Welcome Page',
      assertContent: () => {
        cy.get('h1').should('be.visible')
        cy.get('a[href^="/journey"][role="button"]').should('be.visible')
      }
    },
    {
      path: '/journey',
      name: 'Journey Page',
      assertContent: () => {
        cy.get('h1', { timeout: 20000 }).should('be.visible')
        cy.get('a[href^="/explore/"]').should('be.visible')
      }
    },
    {
      path: '/guide',
      name: 'Cyborg Guide Page',
      assertContent: () => cy.contains('.display-1', 'Cyborg Guide').should('be.visible')
    },
    {
      path: '/wiki',
      name: 'Wiki Page',
      assertContent: () => cy.get('h1').should('be.visible')
    },
    {
      path: '/gilbertogil',
      name: 'Gilberto Gil Page',
      assertContent: () => {
        cy.get('h1').should('be.visible')
        cy.get('img[alt="Kappa Sigma Mu Title"]').should('be.visible')
      }
    },
    {
      path: '/futurivel',
      name: 'Futurivel Page',
      assertContent: () => cy.contains('.display-1', 'Gil Futurível').should('be.visible')
    }
  ]

  primaryRoutes.forEach(({ path, name, assertContent }) => {
    it(`should load ${name} (${path})`, () => {
      if (path === '/futurivel') {
        // Route rendering does not depend on the third-party video host.
        cy.intercept('GET', 'https://drive.google.com/file/d/*/preview', {
          statusCode: 200,
          headers: { 'content-type': 'text/html' },
          body: '<html><body></body></html>'
        })
      }

      cy.visit(path, { timeout: 5000 })

      cy.get('nav').should('exist')

      assertContent()
    })
  })
})

describe('Explore Routes Smoke Tests', () => {
  const exploreRoutes = [
    { path: '/explore/bidders', name: 'Bidders' },
    { path: '/explore/candidates', name: 'Candidates' },
    { path: '/explore/members', name: 'Members' },
    { path: '/explore/payouts', name: 'Payouts' },
    { path: '/explore/suspended', name: 'Suspended' }
  ]

  beforeEach(() => {
    cy.visit('/')
  })

  exploreRoutes.forEach(({ path, name }) => {
    it(`should load ${name} page (${path})`, () => {
      cy.visit(`${path}?rpc=ws://localhost:8000`)

      cy.get('body').should('be.visible')
      cy.get('nav').should('exist')
      cy.url().should('include', path)
    })
  })

  it('should render the dashboard at /explore', () => {
    cy.visit('/explore?rpc=ws://localhost:8000')

    cy.url().should('match', /\/explore\?rpc=/)
    cy.getBySel('explore-dashboard', { timeout: 20000 }).should('be.visible')
    cy.get('body').should('be.visible')
  })

  it('should navigate between explore sub-routes', () => {
    cy.visit('/explore/bidders?rpc=ws://localhost:8000')
    cy.url().should('include', '/explore/bidders')

    cy.visit('/explore/members?rpc=ws://localhost:8000')
    cy.url().should('include', '/explore/members')
    cy.get('body').should('be.visible')

    cy.visit('/explore/candidates?rpc=ws://localhost:8000')
    cy.url().should('include', '/explore/candidates')
    cy.get('body').should('be.visible')
  })

  it('should maintain query parameter during navigation', () => {
    cy.visit('/explore/bidders?rpc=ws://localhost:8000')

    cy.url().should('include', 'rpc=ws://localhost:8000')
  })
})

describe('Proof of Ink Routes Smoke Tests', () => {
  const poiRoutes = [
    { path: '/explore/poi/examples', name: 'POI Examples' },
    { path: '/explore/poi/rules', name: 'POI Rules' },
    { path: '/explore/poi/gallery', name: 'POI Gallery' },
    { path: '/explore/poi/next-head', name: 'POI Next Head' }
  ]

  beforeEach(() => {
    cy.visit('/?rpc=ws://localhost:8000')
  })

  poiRoutes.forEach(({ path, name }) => {
    it(`should load ${name} page (${path})`, () => {
      cy.visit(`${path}?rpc=ws://localhost:8000`)

      cy.get('body').should('be.visible')
      cy.get('nav').should('exist')
      cy.url().should('include', path)
    })
  })

  it('should redirect /explore/poi to /explore/poi/examples', () => {
    cy.visit('/explore/poi?rpc=ws://localhost:8000')

    cy.url().should('include', '/explore/poi/examples')
    cy.get('body').should('be.visible')
  })

  it('should navigate between POI sub-routes', () => {
    cy.visit('/explore/poi/examples?rpc=ws://localhost:8000')
    cy.url().should('include', '/explore/poi/examples')
    cy.get('body').should('be.visible')

    cy.visit('/explore/poi/rules?rpc=ws://localhost:8000')
    cy.url().should('include', '/explore/poi/rules')
    cy.get('body').should('be.visible')

    cy.visit('/explore/poi/gallery?rpc=ws://localhost:8000')
    cy.url().should('include', '/explore/poi/gallery')
    cy.get('body').should('be.visible')

    cy.visit('/explore/poi/next-head?rpc=ws://localhost:8000')
    cy.url().should('include', '/explore/poi/next-head')
    cy.get('body').should('be.visible')
  })

  it('should maintain query parameter in POI routes', () => {
    cy.visit('/explore/poi/examples?rpc=ws://localhost:8000')

    cy.url().should('include', 'rpc=ws://localhost:8000')

    cy.visit('/explore/poi/gallery?rpc=ws://localhost:8000')
    cy.url().should('include', 'rpc=ws://localhost:8000')
  })
})

describe('API Connection Smoke Tests', () => {
  it('should connect to Chopsticks successfully', () => {
    cy.visit('/explore/members?rpc=ws://localhost:8000')

    cy.get('body').should('be.visible')

    cy.get('body').then(($body) => {
      const bodyText = $body.text()

      expect(bodyText.length).to.be.greaterThan(10)
      expect(bodyText).to.not.equal('Loading...')
    })

    cy.get('body').should('not.contain', 'Failed to connect')
    cy.get('body').should('not.contain', 'API error')
  })

  it('should display chain information', () => {
    cy.visit('/explore/members?rpc=ws://localhost:8000')

    cy.get('body').should('be.visible')
    cy.get('nav').should('exist')
    cy.url().should('include', 'explore')
  })

  it('should initialize API without crashing', () => {
    cy.visit('/explore/members?rpc=ws://localhost:8000')

    cy.getBySel('blockchain-data', { timeout: 20000 }).should('be.visible')
    cy.get('body').should('be.visible')
    cy.get('nav').should('exist')
  })
})

describe('Query Parameter Preservation Smoke Tests', () => {
  const testRpc = 'ws://localhost:8000'

  it('should preserve ?rpc parameter on initial load', () => {
    cy.visit(`/?rpc=${testRpc}`)

    cy.url().should('include', `rpc=${testRpc}`)
    cy.get('body').should('be.visible')
  })

  it('should preserve ?rpc parameter on the dashboard and through redirects', () => {
    cy.visit(`/explore?rpc=${testRpc}`)

    cy.url().should('include', '/explore?')
    cy.url().should('include', `rpc=${testRpc}`)

    cy.visit(`/explore/poi?rpc=${testRpc}`)

    cy.url().should('include', '/explore/poi/examples')
    cy.url().should('include', `rpc=${testRpc}`)
  })

  it('should preserve params in deeply nested routes', () => {
    cy.visit(`/explore/poi/gallery?rpc=${testRpc}`)

    cy.url().should('include', '/explore/poi/gallery')
    cy.url().should('include', `rpc=${testRpc}`)

    cy.visit(`/explore/poi/rules?rpc=${testRpc}`)

    cy.url().should('include', '/explore/poi/rules')
    cy.url().should('include', `rpc=${testRpc}`)
  })
})
