import { useLayoutEffect, useState } from 'react'
import { Nav } from 'react-bootstrap'
import { useLocation } from 'react-router'
import styled from 'styled-components'
import { LoadingSpinner } from './LoadingSpinner'
import { LinkWithQuery } from '@/components/LinkWithQuery'

type Totals = {
  bidders: number
  candidates: number
  members: number
  maxMembers: number
  suspendedMembers: number
}

const NavigationBar = ({ totals, loading = false }: { totals: Totals; loading?: boolean }) => {
  const [showSubNav, setShowSubNav] = useState(false)
  const location = useLocation()

  useLayoutEffect(() => {
    setShowSubNav(location.pathname.startsWith('/explore/poi'))
  }, [location])

  return (
    <>
      <StyledNav
        defaultActiveKey="/explore/bidders"
        className={showSubNav ? 'py-2 mt-4' : 'py-2 my-4'}
      >
        <StyledNavItem>
          <Nav.Link as={LinkWithQuery} to="/explore/bidders">
            Bidders {loading ? <LoadingSpinner center={false} small /> : `(${totals.bidders})`}
          </Nav.Link>
        </StyledNavItem>
        <StyledNavItem>
          <Nav.Link as={LinkWithQuery} to="/explore/candidates">
            Candidates {loading ? <LoadingSpinner center={false} small /> : `(${totals.candidates})`}
          </Nav.Link>
        </StyledNavItem>
        <StyledNavItem>
          <Nav.Link as={LinkWithQuery} to="/explore/members">
            Members {loading ? <LoadingSpinner center={false} small /> : `(${totals.members}/${totals.maxMembers})`}
          </Nav.Link>
        </StyledNavItem>
        <StyledNavItem>
          <Nav.Link as={LinkWithQuery} to="/explore/suspended">
            Suspended Members {loading ? <LoadingSpinner center={false} small /> : `(${totals.suspendedMembers})`}
          </Nav.Link>
        </StyledNavItem>
        <StyledNavItem>
          <Nav.Link as={LinkWithQuery} to="/explore/poi">
            Proof of Ink
          </Nav.Link>
        </StyledNavItem>
        <StyledNavItem>
          <Nav.Link as={LinkWithQuery} to="/explore/payouts">
            Payouts
          </Nav.Link>
        </StyledNavItem>
        <StyledNavItem>
          <Nav.Link as={LinkWithQuery} to="/journey">
            Profile
          </Nav.Link>
        </StyledNavItem>
      </StyledNav>
      {showSubNav && (
        <StyledNav defaultActiveKey="/explore/poi/examples" className="py-2 mb-4">
          <StyledNavItem>
            <Nav.Link as={LinkWithQuery} to="/explore/poi/examples">
              Examples
            </Nav.Link>
          </StyledNavItem>
          <StyledNavItem>
            <Nav.Link as={LinkWithQuery} to="/explore/poi/rules">
              Rules
            </Nav.Link>
          </StyledNavItem>
          <StyledNavItem>
            <Nav.Link as={LinkWithQuery} to="/explore/poi/gallery">
              Gallery
            </Nav.Link>
          </StyledNavItem>
          <StyledNavItem>
            <Nav.Link as={LinkWithQuery} to="/explore/poi/next-head">
              Next Head
            </Nav.Link>
          </StyledNavItem>
        </StyledNav>
      )}
    </>
  )
}

const StyledNav = styled(Nav)`
  border-bottom: 1px solid ${(props) => props.theme.colors.darkGrey};
  border-top: 1px solid ${(props) => props.theme.colors.darkGrey};

  @media (max-width: 991.98px) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

const StyledNavItem = styled(Nav.Item)`
  min-width: 0;

  .spinner-border {
    display: inline-block;
    width: 0.8rem;
    height: 0.8rem;
  }
  .nav-link {
    color: ${(props) => props.theme.colors.lightGrey};
    display: flex;
    min-height: 44px;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    overflow-wrap: anywhere;
  }

  @media (hover: hover) and (pointer: fine) {
    .nav-link:hover {
      color: ${(props) => props.theme.colors.white};
      background: ${(props) => props.theme.colors.darkGrey};
    }
  }

  .nav-link:focus-visible {
    outline: 2px solid ${(props) => props.theme.colors.secondary};
    outline-offset: -2px;
  }

  .nav-link.active {
    color: ${(props) => props.theme.colors.white};
  }
`

export { NavigationBar }
