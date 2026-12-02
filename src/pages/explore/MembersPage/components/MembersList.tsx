import type { WalletAccount } from '@talismn/connect-wallets'
import { useEffect, useState } from 'react'
import { Badge, Col } from 'react-bootstrap'
import styled from 'styled-components'
import { useAccount } from '@/account/AccountContext'
import { isSameAddress } from '@/chain/ss58'
import type { AccountId, ExtrinsicResult, SocietyMember } from '@/chain/types'
import { AccountDetailsOffcanvas } from '@/components/AccountDetailsOffcanvas'
import { AccountIdentity } from '@/components/AccountIdentity'
import { AccountIndex } from '@/components/AccountIndex'
import { AccountProofOfInk } from '@/components/AccountProofOfInk'
import { DataHeaderRow, DataRow } from '@/components/base'
import { VoteButton } from '@/pages/explore/CandidatesPage/components/VoteButton'
import { LoadingSpinner } from '@/pages/explore/components/LoadingSpinner'
import { toastByStatus } from '@/pages/explore/helpers'

const StyledDataRow = styled(DataRow)`
  background-color: ${(props) => (props.$isDefender ? props.theme.colors.black : '')};
  border: ${(props) => (props.$isDefender ? `2px solid ${props.theme.colors.secondary}` : '')};
  @media (max-width: 991.98px) {
    display: grid;
    grid-template-columns: 64px minmax(0, 1fr);
    align-items: center;
    gap: 8px 0;
    padding: 12px 0;
    margin-inline: 0;
    line-height: 1.5;

    > * {
      min-width: 0;
      width: 100%;
    }

    > :first-child {
      grid-row: span 2;
    }

    > :nth-child(n + 4) {
      grid-column: 1 / -1;
    }

    .badge {
      margin-block: 4px;
    }
  }
`
type Props = { members: SocietyMember[]; activeAccount: WalletAccount | undefined; handleUpdate: () => void }

const MembersList = ({ members, activeAccount, handleUpdate }: Props): JSX.Element => {
  const { level, isLevelLoading, isSignerLoading } = useAccount()
  const [activeAccountIsDefenderVoter, setActiveAccountIsDefenderVoter] = useState(false)
  const [disabledVote, setDisabledVote] = useState(false)
  const [selectedMember, setSelectedMember] = useState<AccountId | null>(null)
  const [showDetails, setShowDetails] = useState(false)
  useEffect(() => {
    setActiveAccountIsDefenderVoter(
      members.some((member) => member.isDefenderVoter && isSameAddress(member.accountId, activeAccount?.address))
    )
  }, [members, activeAccount])
  const showMessage = (result: ExtrinsicResult) => {
    setDisabledVote(result.status === 'loading')
    toastByStatus[result.status](result.message, { id: result.message })
  }
  if (activeAccount && (isLevelLoading || isSignerLoading)) return <LoadingSpinner />
  if (members.length === 0) return <>No members</>
  return (
    <div data-test="members-list">
      {selectedMember && (
        <div data-test="member-detail-panel">
          <AccountDetailsOffcanvas
            accountId={selectedMember}
            show={showDetails}
            onClose={() => setShowDetails(false)}
          />
        </div>
      )}
      <DataHeaderRow className="d-none d-lg-flex text-center">
        <Col lg={1}>#</Col>
        <Col lg={3} className="text-center text-lg-start">
          Account
        </Col>
        <Col lg={2} className="text-center text-lg-start">
          Index
        </Col>
        <Col lg={2} className="text-center text-lg-start">
          {level === 'cyborg' && 'Defender Vote'}
        </Col>
        <Col lg={1} className="text-center text-lg-start">
          Strikes
        </Col>
        <Col lg={3}></Col>
      </DataHeaderRow>
      {members.map((member) => (
        <StyledDataRow
          key={member.accountId}
          $isDefender={member.isDefender}
          data-test={`member-row-${member.accountId}`}
        >
          <Col lg={1} className="text-center">
            <button
              type="button"
              className="border-0 bg-transparent p-0"
              aria-label={`View Proof-of-Ink and account details for ${member.accountId}`}
              onClick={() => {
                setSelectedMember(member.accountId)
                setShowDetails(true)
              }}
            >
              <AccountProofOfInk accountId={member.accountId} thumbnail />
            </button>
          </Col>
          <Col
            lg={3}
            className="text-center text-lg-start text-truncate"
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                setSelectedMember(member.accountId)
                setShowDetails(true)
              }
            }}
            onClick={() => {
              setSelectedMember(member.accountId)
              setShowDetails(true)
            }}
          >
            <AccountIdentity accountId={member.accountId} />
          </Col>
          <Col lg={2} className="text-center text-lg-start text-truncate">
            <AccountIndex accountId={member.accountId} />
          </Col>
          <Col
            lg={2}
            className={`d-flex justify-content-lg-start justify-content-center align-items-center py-2 ${
              member.isDefender && level === 'cyborg' ? 'd-inline' : 'd-none d-lg-inline p-0'
            }`}
            data-test={member.isDefender ? 'defender-section' : undefined}
          >
            {member.isDefender && level === 'cyborg' && (
              <>
                <VoteButton
                  disabled={disabledVote}
                  showMessage={showMessage}
                  successText="Approval vote sent."
                  waitingText="Request sent. Waiting for response..."
                  vote={{ approve: true, voterAccount: activeAccount!, accountId: member.accountId, type: 'defender' }}
                  icon="approve"
                  handleUpdate={handleUpdate}
                  data-test="defender-approve-button"
                />
                <VoteButton
                  disabled={disabledVote}
                  showMessage={showMessage}
                  successText="Rejection vote sent."
                  waitingText="Request sent. Waiting for response..."
                  vote={{ approve: false, voterAccount: activeAccount!, accountId: member.accountId, type: 'defender' }}
                  icon="reject"
                  handleUpdate={handleUpdate}
                  data-test="defender-reject-button"
                />
              </>
            )}
          </Col>
          <Col lg={1} className="text-center text-lg-start" data-test={`member-strikes-${member.accountId}`}>
            <span style={{ color: member.strikes > 5 ? 'red' : 'white' }}>
              {member.strikes}
              <span style={{ color: member.strikes > 5 ? 'red' : 'white' }} className="d-inline d-lg-none">
                &nbsp;strikes
              </span>
            </span>
          </Col>
          <Col lg={3} className="text-center text-lg-end" data-test={`member-badges-${member.accountId}`}>
            {member.isDefender && (
              <Badge pill bg="primary" className="me-2 p-2">
                Defender
              </Badge>
            )}
            {member.isFounder && (
              <Badge pill bg="dark" className="me-2 p-2">
                Founder
              </Badge>
            )}
            {member.isHead && (
              <Badge pill bg="dark" className="me-2 p-2">
                Society Head
              </Badge>
            )}
            {member.isSkeptic && (
              <Badge pill bg="danger" className="me-2 p-2">
                Round Skeptic
              </Badge>
            )}
            {member.rank > 0 && (
              <Badge pill bg="dark" className="me-2 p-2">
                Ranked
              </Badge>
            )}
            {member.isDefender && activeAccountIsDefenderVoter && (
              <Badge bg="secondary" text="black">
                Voted
              </Badge>
            )}
          </Col>
        </StyledDataRow>
      ))}
    </div>
  )
}

export { MembersList }
