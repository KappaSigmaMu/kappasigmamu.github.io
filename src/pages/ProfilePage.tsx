import { useState } from 'react'
import { Alert, Badge, Button } from 'react-bootstrap'
import { FaCheck, FaCopy } from 'react-icons/fa6'
import styled from 'styled-components'
import { PROFILE_LEVELS, PROFILE_STAGES, type ProfileLevel } from '@/account/profile'
import { useProfile, type ProfileState } from '@/account/useProfile'
import { useAssetHub } from '@/chain/ChainProvider'
import { useChainQuery } from '@/chain/hooks'
import { clearIndicesCache, getAccountIndex } from '@/chain/indices'
import { AccountIdentity } from '@/components/AccountIdentity'
import { IndexSelectorModal } from '@/components/IndexSelectorModal'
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
  const selectedIndex = PROFILE_LEVELS.indexOf(viewedLevel)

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
              <Level level={viewedLevel} />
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
              {PROFILE_LEVELS.map((stage, step) => (
                <li key={stage}>
                  <StageButton
                    type="button"
                    $selected={viewedLevel === stage}
                    aria-pressed={viewedLevel === stage}
                    aria-current={activeAccount && stage === level ? 'step' : undefined}
                    onClick={() => setViewedLevel(stage)}
                  >
                    <span className="small">Step {step + 1}</span>
                    <strong>{PROFILE_STAGES[stage].name}</strong>
                    {activeAccount && stage === level && <span className="small">You are here</span>}
                  </StageButton>
                </li>
              ))}
            </Stages>
            <div className="d-flex justify-content-between gap-3 mt-3">
              <Button
                variant="outline-light"
                disabled={selectedIndex === 0}
                onClick={() => setViewedLevel(PROFILE_LEVELS[selectedIndex - 1])}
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
  @media (max-width: 575px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`

const StageButton = styled.button<{ $selected: boolean }>`
  width: 100%;
  height: 100%;
  min-height: 112px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 16px;
  text-align: left;
  border-radius: 12px;
  color: ${(props) => props.theme.colors.white};
  border: 1px solid ${(props) => props.$selected ? props.theme.colors.secondary : props.theme.colors.lightGrey};
  background: ${(props) => props.$selected ? props.theme.colors.darkGrey : 'transparent'};
  &[aria-current='step'] strong { color: ${(props) => props.theme.colors.secondary}; }
  &:focus-visible { outline: 2px solid ${(props) => props.theme.colors.secondary}; outline-offset: 3px; }
`

export { ProfilePage }
