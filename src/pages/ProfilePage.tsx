import { useState } from 'react'
import { Alert, Badge, Button } from 'react-bootstrap'
import { FaCheck, FaCopy } from 'react-icons/fa6'
import styled from 'styled-components'
import { journeyStep, PROFILE_LEVELS, PROFILE_STAGES, type ProfileLevel } from '@/account/profile'
import { useProfile, type ProfileState } from '@/account/useProfile'
import { useAssetHub } from '@/chain/ChainProvider'
import { useChainQuery } from '@/chain/hooks'
import { clearIndicesCache, getAccountIndex } from '@/chain/indices'
import { AccountIdentity } from '@/components/AccountIdentity'
import { IndexSelectorModal } from '@/components/IndexSelectorModal'
import { JourneyCanary } from '@/components/JourneyCanary'
import { Level } from '@/components/Level'
import { LinkWithQuery } from '@/components/LinkWithQuery'
import { NextStep } from '@/components/NextStep'
import { Wallets } from '@/components/Wallets'
import { notify } from '@/notifications/store'
import { Identicon } from '@/pages/explore/components/Identicon'
import { LoadingSpinner } from '@/pages/explore/components/LoadingSpinner'

const ProfilePage = () => {
  const profile = useProfile()
  const accountKey = `${profile.activeAccount?.address ?? 'disconnected'}:${profile.level}`
  return <ProfileContent key={accountKey} profile={profile} />
}

const ProfileContent = ({ profile }: { profile: ProfileState }) => {
  const { activeAccount, level, loading, error, member, actionState } = profile
  const [viewedLevel, setViewedLevel] = useState<ProfileLevel>(level)
  const [showWallets, setShowWallets] = useState(false)
  const [showIndex, setShowIndex] = useState(false)
  const [copied, setCopied] = useState(false)
  const { api } = useAssetHub()
  const index = useChainQuery(
    () => api && activeAccount ? getAccountIndex(api, activeAccount.address) : undefined,
    [api, activeAccount?.address]
  )
  const openIndexSelector = () => {
    if (api) clearIndicesCache(api)
    setShowIndex(true)
  }
  const copyAddress = async () => {
    if (!activeAccount) return
    try {
      await navigator.clipboard.writeText(activeAccount.address)
      setCopied(true)
    } catch {
      notify.message('error', 'Could not copy the address', {
        detail: 'Select and copy it below.',
        id: 'copy-profile-address'
      })
    }
  }
  const selectedIndex = journeyStep(viewedLevel) - 1
  const previous = viewedLevel === 'defender' ? 'cyborg' : PROFILE_LEVELS[selectedIndex - 1]
  const current = activeAccount && !error ? level : undefined
  const stageButton = (stage: ProfileLevel) => (
    <StageButton
      type="button"
      $selected={viewedLevel === stage}
      aria-pressed={viewedLevel === stage}
      aria-current={current === stage ? 'step' : undefined}
      onClick={() => setViewedLevel(stage)}
    >
      <JourneyCanary level={stage} current={current === stage} thumbnail />
      <span className="small">{stage === 'defender' ? 'Side path' : `Step ${journeyStep(stage)}`}</span>
      <strong>{PROFILE_STAGES[stage].name}</strong>
      {current === stage && <span className="small">You are here</span>}
    </StageButton>
  )

  return (
    <Page as="main">
      <PageTitle>Profile</PageTitle>
      {!activeAccount && (
        <Alert variant="secondary">
          Connect a wallet to see your status and available actions. You can explore every stage below.
        </Alert>
      )}
      {error && (
        <Alert variant="danger">
          Unable to load your Society status: {error.message}. Actions are disabled until the connection recovers.
        </Alert>
      )}
      {loading && !error ? <LoadingSpinner /> : (
        <>
          <ProfileGrid>
            <Artwork>
              <Level level={viewedLevel} current={current === viewedLevel} />
              <LinkWithQuery to="/explore/poi/gallery" className="btn btn-outline-light w-100 mt-3">
                View Gallery
              </LinkWithQuery>
            </Artwork>
            <Details>
              <dl>
                <dt>Identity</dt>
                <dd className="identity">
                  {activeAccount ? <AccountIdentity accountId={activeAccount.address} /> : 'No wallet connected'}
                  {activeAccount && (
                    <Badge
                      bg={level === 'cyborg' ? 'primary' : 'secondary'}
                      text={level === 'cyborg' ? 'light' : 'dark'}
                    >
                      {PROFILE_STAGES[level].name}
                    </Badge>
                  )}
                  {member && <Badge bg="danger">Strikes: {member.strikes}</Badge>}
                </dd>
                <dt>Index</dt>
                <dd className="d-flex align-items-center gap-3 flex-wrap">
                  <span>
                    {!activeAccount ? '—'
                      : index.isLoading ? 'Loading…' : index.error ? 'Unavailable' : index.data ?? 'Not set'}
                  </span>
                  {activeAccount && (
                    <Button size="sm" variant="outline-light" onClick={openIndexSelector}>
                      Set Index
                    </Button>
                  )}
                </dd>
                <dt>Address</dt>
                <dd>
                  {activeAccount ? (
                    <Address>
                      <Identicon value={activeAccount.address} size={32} theme="polkadot" />
                      <span>{activeAccount.address}</span>
                      <Button
                        size="sm"
                        variant="outline-secondary"
                        aria-label={copied ? 'Address copied' : 'Copy address'}
                        onClick={() => void copyAddress()}
                      >
                        {copied ? <FaCheck /> : <FaCopy />}
                      </Button>
                    </Address>
                  ) : '—'}
                </dd>
              </dl>
              <NextStep
                level={viewedLevel}
                state={actionState}
                onConnect={() => setShowWallets(true)}
              />
            </Details>
          </ProfileGrid>
          <Journey aria-labelledby="journey-title">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
              <h2 id="journey-title" className="h4 mb-0">Your Journey</h2>
              {activeAccount && viewedLevel !== level && (
                <Button variant="outline-secondary" size="sm" onClick={() => setViewedLevel(level)}>
                  Back to my level
                </Button>
              )}
            </div>
            <Stages aria-label="Journey levels">
              {PROFILE_LEVELS.map((stage) => (
                <li key={stage}>
                  {stageButton(stage)}
                  {stage === 'cyborg' && <Branch>{stageButton('defender')}</Branch>}
                </li>
              ))}
            </Stages>
            <div className="d-flex justify-content-between gap-3 mt-3">
              <Button
                variant="outline-light"
                disabled={selectedIndex === 0}
                onClick={() => setViewedLevel(previous)}
              >
                Previous level
              </Button>
              <Button
                variant="outline-light"
                disabled={selectedIndex === PROFILE_LEVELS.length - 1}
                onClick={() => setViewedLevel(PROFILE_LEVELS[selectedIndex + 1])}
              >
                Next level
              </Button>
            </div>
          </Journey>
        </>
      )}
      <Wallets show={showWallets} setShow={setShowWallets} />
      {showIndex && (
        <IndexSelectorModal
          show={showIndex}
          onHide={() => { setShowIndex(false); index.refetch() }}
          onIndexChange={index.refetch}
        />
      )}
    </Page>
  )
}

const Page = styled.main`
  width: 100%;
  max-width: 1248px;
  margin-inline: auto;
  padding: 40px 24px 64px;
  @media (max-width: 575px) { padding: 24px 16px 40px; }
`

const PageTitle = styled.h1`
  text-transform: uppercase;
  font-size: 40px;
  border-bottom: 2px solid ${(props) => props.theme.colors.lightGrey};
  padding-bottom: 16px;
  margin-bottom: 40px;
`

const ProfileGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 32px;
  @media (max-width: 767px) { grid-template-columns: 1fr; gap: 24px; }
`

const Artwork = styled.div`
  min-width: 0;
  @media (max-width: 767px) { width: min(100%, 320px); margin-inline: auto; }
`

const Details = styled.div`
  min-width: 0;
  dt { font-weight: 400; color: ${(props) => props.theme.colors.grey}; margin-bottom: 4px; }
  dd { margin-bottom: 24px; }
  .identity { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 24px; }
  .identity > div { min-width: 0; overflow-wrap: anywhere; }
  .identity .badge { font-size: 12px; }
`

const Address = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  > span { overflow-wrap: anywhere; min-width: 0; }
  > :first-child, > button { flex-shrink: 0; }
`

const Journey = styled.section`
  margin-top: 48px;
`

const Stages = styled.ol`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;
  li { display: grid; grid-template-rows: subgrid; grid-row: span 2; }
  @media (max-width: 767px) {
    grid-template-columns: 1fr;
    gap: 8px;
    li { display: block; grid-row: auto; }
  }
`

const StageButton = styled.button<{ $selected: boolean }>`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 16px 8px;
  border-radius: 12px;
  color: ${(props) => props.theme.colors.white};
  border: 1px solid ${(props) => props.$selected ? props.theme.colors.secondary : props.theme.colors.lightGrey};
  background: ${(props) => props.$selected ? props.theme.colors.darkGrey : 'transparent'};
  @media (max-width: 767px) {
    --thumbnail: 44px;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 10px;
    padding: 10px;
    strong { margin-right: auto; }
    &[aria-current='step'] span:last-child { margin-left: auto; }
  }
  &[aria-current='step'] strong { color: ${(props) => props.theme.colors.secondary}; }
  &:focus-visible { outline: 2px solid ${(props) => props.theme.colors.secondary}; outline-offset: 3px; }
`

const Branch = styled.div`
  position: relative;
  padding-left: 20px;
  &::before {
    content: '';
    position: absolute;
    left: 6px;
    top: -12px;
    width: 14px;
    height: calc(50% + 12px);
    border: dashed ${(props) => props.theme.colors.secondary};
    border-width: 0 0 1px 1px;
    border-radius: 0 0 0 10px;
  }
  ${StageButton} {
    --thumbnail: 42px;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    padding: 8px;
    column-gap: 8px;
  }
  @media (max-width: 767px) {
    margin-top: 10px;
    ${StageButton} { justify-content: flex-start; }
  }
`

export { ProfilePage }
