import { Col, Container, Row } from 'react-bootstrap'
import styled from 'styled-components'
import { ExternalLink } from '@/components/base'
import { LinkWithQuery } from '@/components/LinkWithQuery'
import CanaryRed from '@/static/grid-canary-red.png'
import CanaryGreen from '@/static/spots-canary-green.png'

const WikiLink = styled(ExternalLink).attrs(() => ({
  href: '/wiki'
}))`
  font-size: 24px;
  font-weight: 700;
  text-decoration: none;
`

const SocietyElementLink = styled(ExternalLink).attrs(() => ({
  href: 'https://riot.im/app/#/room/#kappasigmamulounge:matrix.parity.io'
}))`
  text-decoration: none;
`

const CyborgGuidePage = () => {
  return (
    <Guide>
      <Row>
        <Col xs={12} lg={6} className="px-0">
          <GuideTitleRow className="mb-5">
            <GuideTitle xs className="display-1 text-uppercase text-center d-flex align-items-center">
              Cyborg Guide
            </GuideTitle>
          </GuideTitleRow>
          <JourneyIntroContainer className="px-0 position-relative">
            <GuideRow className="mb-5 pt-5">
              <Col>
                <div className="h1 text-uppercase font-weight-bold">The journey</div>
                <p className="mb-1">To become a Cyborg means to get a membership in the Kappa Sigma Mu Society.</p>
                <div className="mb-5">
                  <WikiLink>You can learn more about it here.</WikiLink>
                </div>
              </Col>
            </GuideRow>
          </JourneyIntroContainer>
          <TimelineContainer>
            <GuideRow>
              <Col>
                <span className="badge rounded-pill bg-primary text-uppercase">Level 1</span>
              </Col>
            </GuideRow>
            <GuideRow>
              <Col className="mb-2">
                <div className="h1">Human</div>
              </Col>
            </GuideRow>
            <GuideRow className="pb-5">
              <Col>
                <strong>
                  <p className="mb-1">Connect your wallet</p>
                </strong>
                <p>You start out as a Human, with your Polkadot Wallet connected.</p>
              </Col>
            </GuideRow>
          </TimelineContainer>
          <TimelineContainer>
            <GuideRow>
              <Col>
                <span className="badge rounded-pill bg-primary text-uppercase">Level 2</span>
              </Col>
            </GuideRow>
            <GuideRow>
              <Col className="mb-2">
                <div className="h1">Bidder</div>
              </Col>
            </GuideRow>
            <GuideRow className="pb-5">
              <Col>
                <strong>
                  <p className="mb-1">Place a Bid</p>
                </strong>
                <p>
                  Then you must place a bid. Your bid is the KSM value you want to receive for getting your Cyborg
                  Tattoo, or Proof of Ink (PoI). This process will require some fees.
                </p>
                <strong>
                  <p className="mb-1">Get your Bid Accepted</p>
                </strong>
                <p>
                  You must do this inside a time frame, the Round. Your bid will only get accepted if it’s between the
                  smallest bids which sum is below the pot value of the round. It is like a reverse auction.
                </p>
              </Col>
            </GuideRow>
          </TimelineContainer>
          <TimelineContainer>
            <GuideRow>
              <Col>
                <span className="badge rounded-pill bg-primary text-uppercase">Level 3</span>
              </Col>
            </GuideRow>
            <GuideRow>
              <Col className="mb-2">
                <div className="h1">Candidate</div>
              </Col>
            </GuideRow>
            <GuideRow className="pb-5">
              <Col>
                <strong>
                  <p className="mb-1">Becoming a Candidate</p>
                </strong>
                <p className="mb-1">
                  When your bid gets accepted, you become a Candidate. Now it’s time to get tattoed!
                </p>
                <p>
                  <LinkWithQuery to="/explore/poi/rules">See the rules for your PoI here.</LinkWithQuery>
                </p>
                <strong>
                  <p className="mb-1">Your tattoo, the Proof of Ink (PoI)</p>
                </strong>
                <p>
                  After getting your PoI, it’s time to show it to the world! You can submit a photo or video of it&nbsp;
                  <SocietyElementLink>here on our Kappa Sigma Mu Lounge.</SocietyElementLink>
                </p>
                <strong>
                  <p className="mb-1">Getting votes on your Proof of Ink</p>
                </strong>
                <p>
                  Once it is submitted, the Cyborgs can vote for your approval. You’re almost there! Just be careful
                  with your timeframe, you have only one round to get the PoI <b>and</b> get voted.
                </p>
              </Col>
            </GuideRow>
          </TimelineContainer>
          <TimelineContainer>
            <GuideRow>
              <Col>
                <span className="badge rounded-pill bg-primary text-uppercase">Level 4</span>
              </Col>
            </GuideRow>
            <GuideRow>
              <Col className="mb-2">
                <div className="h1">Cyborg</div>
              </Col>
            </GuideRow>
            <GuideRow>
              <Col>
                <strong>
                  <p className="mb-1">Becoming a Cyborg</p>
                </strong>
                <p>
                  Once the round is up, one random vote will decide if you are a Cyborg or not. It’s not the majority of
                  votes! Still, the most you get approved, the better are your chances.
                </p>
                <strong>
                  <p className="mb-1">
                    Congrats! You are now a Society member. You can vote, be a Skeptic or a Defender
                  </p>
                </strong>
                <p>
                  As a Cyborg, you can now vote on new Candidates. If you are a Skeptic in the Round, you must vote,
                  otherwise you get a strike. 10 strikes eliminate you from the Society. Cyborgs also can be requested
                  to show their PoI again, as Defenders, to prove they still have their PoI.
                </p>
                <strong>
                  <p className="mb-1">Request a Payout</p>
                </strong>
                <p>
                  Once you become a Cyborg, there is a period to wait until you can request your payout, the bid you
                  placed. Once this period is up, you can request it here on this website.
                </p>
              </Col>
            </GuideRow>
          </TimelineContainer>
        </Col>
        <Col xs={12} lg={6}>
          <CanaryImg src={CanaryRed} alt="Grid Canary Red" />
        </Col>
      </Row>
      <GuideFooter aria-label="Cyborg guide resources">
        <Row className="g-4">
          {footerGroups.map(({ title, links }) => (
            <Col xs={12} md={4} key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <ExternalLink href={href}>{label}</ExternalLink>
                  </li>
                ))}
              </ul>
            </Col>
          ))}
        </Row>
      </GuideFooter>
    </Guide>
  )
}

const footerGroups = [
  {
    title: 'About',
    links: [
      {
        label: 'Become a Cyborg',
        href: '/wiki'
      },
      { label: 'Kusama Network', href: 'https://kusama.network/' }
    ]
  },
  {
    title: 'Community',
    links: [
      {
        label: 'Cyborg Lounge',
        href: 'https://matrix.to/#/!BUmiAAnAYSRGarqwOt:matrix.parity.io?via=matrix.parity.io'
      },
      { label: 'Subsocial', href: 'https://docs.subsocial.network/' },
      { label: 'The Third Generation', href: 'https://www.youtube.com/watch?v=-JfQ2vCipWU' }
    ]
  },
  {
    title: 'Development',
    links: [
      { label: 'GitHub', href: 'https://github.com/KappaSigmaMu/kappasigmamu.github.io' },
      {
        label: 'Brand Guide (Google Drive)',
        href: 'https://drive.google.com/drive/u/1/folders/1ReG63yRvPgIRRyryDTbrACHELcZoMkA3'
      },
      {
        label: 'Brand Guide (IPFS)',
        href: 'https://gateway.pinata.cloud/ipfs/QmdPbLxVDZAWyt3w8tpaa92CC3dkMTVfCvV8K9ZYkiSUBh'
      }
    ]
  }
]

const GuideFooter = styled.footer`
  position: relative;
  margin-top: 64px;
  /* The footer ends the page, so the fixed mobile canary never shows below it. */
  padding: 32px 0 calc(32px + 5vh);
  border-top: 1px solid ${(props) => props.theme.colors.lightGrey};
  background: ${(props) => props.theme.darkBg};

  h2 {
    color: ${(props) => props.theme.colors.white};
    font-size: 1rem;
    font-weight: 700;
  }

  ul {
    padding: 0;
    margin: 0;
    list-style: none;
  }

  li { margin-top: 8px; }

  a {
    color: ${(props) => props.theme.colors.grey};
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.75rem;
    overflow-wrap: anywhere;

    &:hover, &:focus-visible { color: ${(props) => props.theme.colors.secondary}; }
  }
`

const Guide = styled(Container)`
  position: relative;
  isolation: isolate;
  margin: 0 auto;
  padding-top: 5vh;
`

const GuideRow = styled(Container)`
  padding-left: 12px;
  padding-bottom: 20px;
`

const GuideTitleRow = styled(Container)`
  display: flex;
  justify-content: space-between;
  padding-left: 12px;
  padding-bottom: 20px;
`

const GuideTitle = styled(Col)`
  background: url(${CanaryGreen});
  background-position: center;
  background-size: contain;
  background-repeat: no-repeat;
  font-size: clamp(2rem, 12vw, 5rem);
  color: white;
  font-weight: bolder;
  height: 340px;
`

const JourneyIntroContainer = styled(Container)`
  @media (max-width: 1024px) {
    text-align: center;
  }
`

const TimelineContainer = styled(Container)`
  position: relative;
  @media(min-width: 1024px) {
    border-left: 2px solid grey;
  }
  @media(max-width: 1024px) {
    * {
      color: #fff;
      text-shadow: 2px 2px #000;
      a {
        color: ${(props) => props.theme.colors.secondary}
      }
      span {
        font-weight: bold
      }
    }
  }
  .badge {
    text-shadow: none;
  }
}
`

// Beside the guide it follows the reader down and stops with the guide, above the footer.
const CanaryImg = styled.img`
  position: sticky;
  z-index: -1;
  top: 45vh;
  display: block;
  width: 500px;
  max-width: 100%;
  margin-top: calc(40vh - 64px);

  @media (max-width: 991.98px) {
    position: fixed;
    top: auto;
    bottom: -1%;
    max-width: calc(100vw - 24px);
    margin-top: 0;
    opacity: 0.5;
  }
`

export { CyborgGuidePage }
