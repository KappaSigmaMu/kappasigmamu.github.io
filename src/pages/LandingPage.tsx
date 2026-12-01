import { useMemo, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { isMobile } from 'react-device-detect'
import { useLocation, useNavigate } from 'react-router'
import styled from 'styled-components'
import { LoadingSpinner } from './explore/components/LoadingSpinner'
import { ThreeCanary, defaultConfig, type CanaryConfig } from '@/canary-component'
import { useSociety } from '@/chain/society/SocietyContext'
import { AccountDetailsOffcanvas } from '@/components/AccountDetailsOffcanvas'
import { OutlinedPrimaryLgButton, OutlinedSecondaryLgButton } from '@/components/base'
import KappaSigmaMuTitle from '@/static/kappa-sigma-mu-title.svg'

const customCanaryConfig: CanaryConfig = {
  ...defaultConfig.canary,
  objectUrl: '/static/canary.glb',
  nodeCoords: 'canary.geometry.attributes.position'
}

if (isMobile) {
  customCanaryConfig.cameraPosition = [3, 0.5, 3]
}

interface MemberData {
  [key: string]: string
}

interface MembersData {
  [key: string]: MemberData
}

const LandingPage = () => {
  window.scrollTo(0, 0)

  const navigate = useNavigate()
  const membersState = useSociety().memberEntries
  const members = useMemo(() => membersState.data?.map(({ accountId }) => accountId), [membersState.data])
  const [show, setShow] = useState(false)

  const [selectedMember, setSelectedMember] = useState<MemberData>({})
  const allMembers = useMemo<MembersData>(
    () => Object.fromEntries((members ?? []).map((id) => [id, { hash: id, name: 'unknown', level: 'cyborg' }])),
    [members]
  )

  const handleClose = () => setShow(false)

  const handleCanaryNodeClick = (nodeId: string) => {
    if (allMembers) {
      setShow(true)
      setSelectedMember(allMembers[nodeId])
    }
  }

  const { search } = useLocation()
  const handleButtonClick = (to: string) => navigate(to + search)

  return (
    <>
      {selectedMember?.hash && (
        <AccountDetailsOffcanvas
          accountId={selectedMember.hash}
          show={show}
          onClose={handleClose}
          placement="start"
        />
      )}
      <FullPageHeightRow nogutters="true">
        <div className="position-absolute h-100">
          {members ? (
            <ThreeCanary
              objectUrl={`./static/canary.glb`}
              nodes={members.map((id: string) => ({
                hash: id,
                name: 'Unknown',
                level: allMembers[id]?.level
              }))}
              onNodeClick={handleCanaryNodeClick}
              config={customCanaryConfig}
            />
          ) : (
            <LoadingSpinner />
          )}
        </div>
        <CentralizedCol xs={0} lg={7} />
        <CentralizedCol xs={12} lg={5}>
          <h1 className="d-none d-lg-block">Join the</h1>
          <KappaSigmaMu
            className="d-none d-lg-block"
            src={KappaSigmaMuTitle}
            alt="Kappa Sigma Mu Title"
            width={800}
            style={{ margin: '-140px -180px' }}
          />
          <ActionsContainer className="container">
            <OutlinedPrimaryLgButton onClick={() => handleButtonClick('/explore/bidders')}>
              Explore
              <br />
              Society
            </OutlinedPrimaryLgButton>
            <OutlinedPrimaryLgButton onClick={() => handleButtonClick('/guide')}>
              Cyborg
              <br />
              Guide
            </OutlinedPrimaryLgButton>
            <OutlinedSecondaryLgButton onClick={() => handleButtonClick('/gilbertogil')}>
              Gilberto Gil
              <br />
              Partnership
            </OutlinedSecondaryLgButton>
          </ActionsContainer>
        </CentralizedCol>
      </FullPageHeightRow>
    </>
  )
}

const ActionsContainer = styled.div`
  @media (min-width: 1024px) {
    .btn {
      margin-right: 1rem;
    }
  }
  @media (max-width: 1024px) {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 0.5rem;
    position: absolute;
    left: 0vh;
    bottom: 2vh;
    .btn {
      font-size: 4.5vmin;
    }
  }
`

const KappaSigmaMu = styled.img`
  margin: 50px 0;
  display: block;
  @media (max-width: 1024px) {
    width: 80px;
    height: 80px;
    margin: 10px 0;
  }
`

const FullPageHeightRow = styled(Row)`
  --bs-gutter-x: 0;
  height: 85vh;
  width: 100%;
`

const CentralizedCol = styled(Col)`
  align-items: center;
  margin-bottom: auto;
  margin-top: auto;
  z-index: 1;
`

export { LandingPage }
