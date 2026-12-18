import { Col, Row } from 'react-bootstrap'
import styled from 'styled-components'
import { PROFILE_LEVELS, PROFILE_STAGES, type ProfileLevel } from '@/account/profile'
import { useJourneyStatus } from '@/account/useProfile'
import { ExternalLink } from '@/components/base'
import { JourneyCanary } from '@/components/JourneyCanary'
import { JourneyTrail } from '@/components/JourneyTrail'
import { LinkWithQuery } from '@/components/LinkWithQuery'

const instructions: Record<ProfileLevel, JSX.Element> = {
  human: (
    <>
      <h3>Connect your wallet</h3>
      <p>
        Choose a Polkadot account in <LinkWithQuery to="/profile">your profile</LinkWithQuery>.
        Use this account throughout the journey, from your first bid to your membership claim.
      </p>
      <p>Before you bid, check the <LinkWithQuery to="/explore/poi/rules">Proof of Ink rules</LinkWithQuery>.</p>
    </>
  ),
  bidder: (
    <>
      <h3>Place a Bid</h3>
      <p>
        <LinkWithQuery to="/explore/bidders">Bid the amount of KSM</LinkWithQuery> you want to receive
        for getting your tattoo. Keep enough KSM in your account for transaction fees.
      </p>
      <p>
        It’s a reverse auction. The lowest bids go first, until the round runs out of places or the pot
        can’t cover the next bid. Wait for acceptance before getting inked.
      </p>
    </>
  ),
  candidate: (
    <>
      <h3>Show your Proof of Ink</h3>
      <p>
        Once your bid is accepted, get a permanent tattoo that identifies both Kusama and the Society’s
        current Head. Check the <LinkWithQuery to="/explore/poi/rules">design requirements</LinkWithQuery> first.
      </p>
      <p>
        <LinkWithQuery to="/explore/poi/submit">Submit a photo or video</LinkWithQuery> in time for members
        to vote this round. If approved, <LinkWithQuery to="/profile">claim membership</LinkWithQuery> during
        the claim period.
      </p>
    </>
  ),
  cyborg: (
    <>
      <h3>Take part as a member</h3>
      <p>
        Vote on <LinkWithQuery to="/explore/candidates">new candidates</LinkWithQuery> and vouch for
        bidders. If you’re selected as a Skeptic, missing a vote can cost you a strike. Ten strikes
        can suspend your membership.
      </p>
      <h3>Request a Payout</h3>
      <p>
        After the lock-up period, <LinkWithQuery to="/explore/payouts">collect your bid reward</LinkWithQuery>.
      </p>
    </>
  ),
  defender: (
    <p>
      If your membership is challenged, <LinkWithQuery to="/explore/poi/submit">show your ink again</LinkWithQuery>.
      Members vote on whether you stay. You can rank up without facing a challenge.
    </p>
  ),
  ranked: (
    <>
      <h3>Earn your rank. Learn to fly.</h3>
      <p>
        Wait for your payout to mature or give it up to rank up. You can check the timing
        in <LinkWithQuery to="/explore/payouts">Payouts</LinkWithQuery>.
      </p>
      <p>
        Find your Ranked badge in the <LinkWithQuery to="/explore/members">Members list</LinkWithQuery>.
      </p>
    </>
  )
}

const CyborgGuidePage = () => {
  const { account, level: accountLevel, loading, error } = useJourneyStatus()
  const current = account.activeAccount && (loading || error) ? undefined : accountLevel

  return (
    <Guide>
      <Intro>
        <div>
          <span>The journey</span>
          <h1>Cyborg Guide</h1>
        </div>
        <div>
          <p>
            Joining Kappa Sigma Mu takes more than a wallet. Your tattoo links you to the member before you.
          </p>
          <LinkWithQuery to="/profile">View my journey</LinkWithQuery>
          <LinkWithQuery to="/wiki">Society Wiki</LinkWithQuery>
        </div>
      </Intro>
      <JourneyTrail>
        {PROFILE_LEVELS.map((level, index) => (
          <li key={level}>
            <Stop aria-current={current === level ? 'step' : undefined}>
              <JourneyCanary level={level} waypoint current={current === level} />
              <div>
                <Step>
                  Step 0{index + 1}
                  {current === level && (account.activeAccount ? ' · You are here' : ' · Start here')}
                </Step>
                <h2>{PROFILE_STAGES[level].name}</h2>
                {instructions[level]}
              </div>
              {level === 'cyborg' && (
                <aside
                  aria-label="Defender challenge"
                  aria-current={current === 'defender' ? 'step' : undefined}
                >
                  <JourneyCanary level="defender" waypoint current={current === 'defender'} />
                  <div>
                    <Step>Proof of Ink check{current === 'defender' && ' · You are here'}</Step>
                    <h2>Defender</h2>
                    {instructions.defender}
                  </div>
                </aside>
              )}
            </Stop>
          </li>
        ))}
      </JourneyTrail>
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

const Guide = styled.main`
  width: min(1100px, 100% - 48px);
  margin: 0 auto;
  padding-top: clamp(36px, 6vw, 88px);

  p { color: ${(props) => props.theme.colors.grey}; line-height: 1.65; }
  a:hover, a:focus-visible { text-decoration: underline; }

  @media (max-width: 767px) { width: min(520px, 100% - 32px); }
`

const Intro = styled.header`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
  border-bottom: 1px solid #495057;
  padding-bottom: clamp(28px, 4vw, 56px);

  span {
    display: block;
    margin-bottom: 12px;
    color: #ff58ac;
    font: 600 0.875rem 'IBM Plex Mono', monospace;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  h1 {
    margin: 0;
    font-size: clamp(2rem, 6.1vw, 4.75rem);
    font-weight: 900;
    letter-spacing: -0.055em;
    line-height: 1;
    text-transform: uppercase;
  }
  div:last-child { max-width: 40%; }
  a { display: inline-block; margin-right: 24px; }
  @media (max-width: 767px) {
    display: block;
    h1 { font-size: min(10.8vw, 3.5rem); }
    div:last-child { margin-top: 20px; max-width: none; }
  }
`

const Step = styled.span`
  display: block;
  color: #ff58ac;
  font: 600 0.875rem 'IBM Plex Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 8px;
`

const Stop = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 22% minmax(0, 1fr);
  grid-template-areas: 'art . copy';
  align-items: center;
  padding-block: clamp(40px, 5vw, 64px);

  li:nth-child(even) & { grid-template-areas: 'copy . art'; }
  > div { grid-area: copy; }
  h2 {
    font-size: clamp(2.5rem, 4.5vw, 3.75rem);
    font-weight: 800;
    letter-spacing: -0.045em;
    margin: 0 0 20px;
  }
  h3 { font-size: 1.125rem; font-weight: 700; }
  p:last-child { margin-bottom: 0; }
  &[aria-current='step'] ${Step}, aside ${Step} { color: ${(props) => props.theme.colors.secondary}; }

  aside {
    grid-area: challenge;
    justify-self: end;
    width: min(100%, 340px);
    margin-top: 40px;
    text-align: center;
    > [data-artwork] { width: min(68%, 200px); }
    > div { margin-top: 28px; }
    h2 { font-size: 2rem; margin-bottom: 12px; }
    p { text-wrap: pretty; }
  }

  @media (min-width: 768px) {
    li:nth-child(even) &:has(aside) {
      grid-template-areas: 'copy . art' 'copy . challenge';
      > div { align-self: start; }
    }
  }

  @media (max-width: 767px) {
    &, li:nth-child(even) & {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas: 'art' 'copy' 'challenge';
    }
    padding: 32px 0 32px 54px;
    > div { margin-top: 28px; }
    li:nth-child(even) &:has(aside) {
      grid-template-areas: 'copy' 'art' 'challenge';
      > div { margin: 0 0 28px; }
      aside { justify-self: center; }
    }
    h2 { font-size: clamp(2rem, 10vw, 2.5rem); margin-bottom: 12px; }
  }
`

export { CyborgGuidePage }
