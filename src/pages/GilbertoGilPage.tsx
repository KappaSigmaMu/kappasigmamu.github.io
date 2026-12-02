import { useMemo, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useLocation, useNavigate } from 'react-router'
import styled from 'styled-components'
import { LoadingSpinner } from './explore/components/LoadingSpinner'
import { InteractiveModel, defaultConfig, type ModelConfig } from '@/canary-component'
import { useSociety } from '@/chain/society/SocietyContext'
import { AccountDetailsOffcanvas } from '@/components/AccountDetailsOffcanvas'
import { OutlinedPrimaryLgButton, OutlinedSecondaryLgButton } from '@/components/base'
import KappaSigmaMuTitle from '@/static/kappa-sigma-mu-title.svg'

const customGilConfig: ModelConfig = {
  ...defaultConfig.gil,
  bloom: {
    kernelSize: 1,
    luminanceThreshold: 0.1,
    luminanceSmoothing: 0.05,
    intensity: 0.1
  }
}

interface MemberData {
  [key: string]: string
}

interface MembersData {
  [key: string]: MemberData
}

const GilbertoGilPage = () => {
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

  const handleNodeSelect = (nodeId: string | null) => {
    if (nodeId === null) {
      handleClose()
      return
    }
    setShow(true)
    setSelectedMember(allMembers[nodeId])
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
            <InteractiveModel
              objectUrl={`./static/gil.glb`}
              nodes={members.map((id: string) => ({
                hash: id,
                name: 'Unknown',
                level: allMembers[id]?.level
              }))}
              selectedNodeId={show ? selectedMember.hash : null}
              onNodeSelect={handleNodeSelect}
              ariaLabel="Interactive Gilberto Gil: Kappa Sigma Mu members"
              config={customGilConfig}
            />
          ) : (
            <LoadingSpinner />
          )}
        </div>
        <CentralizedCol xs={0} lg={8} />
        <CentralizedCol xs={12} lg={4}>
          <h1 className="d-none d-lg-block">Join the</h1>
          <KappaSigmaMu
            className="d-none d-lg-block"
            src={KappaSigmaMuTitle}
            alt="Kappa Sigma Mu Title"
            width={800}
            style={{ margin: '-140px -180px' }}
          />
          <ActionsContainer>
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
            <OutlinedSecondaryLgButton onClick={() => handleButtonClick('/futurivel')}>
              About the
              <br /> partnership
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

export { GilbertoGilPage }
