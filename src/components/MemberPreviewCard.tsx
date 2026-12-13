import { useId } from 'react'
import { Badge, Button, CloseButton } from 'react-bootstrap'
import { FaArrowRight } from 'react-icons/fa6'
import styled from 'styled-components'
import { PROFILE_STAGES } from '@/account/profile'
import type { AccountId } from '@/chain/types'
import { AccountIdentity } from '@/components/AccountIdentity'
import { AccountProofOfInk } from '@/components/AccountProofOfInk'

interface MemberPreviewCardProps {
  accountId: AccountId
  strikes: number
  onClose: () => void
  onViewProfile: () => void
}

export function MemberPreviewCard({ accountId, strikes, onClose, onViewProfile }: MemberPreviewCardProps) {
  const headingId = useId()
  return (
    <Card data-testid="member-preview-card" role="region" aria-labelledby={headingId}>
      <Artwork>
        <AccountProofOfInk accountId={accountId} thumbnail />
      </Artwork>
      <Details>
        <Dismiss aria-label="Close" variant="white" onClick={onClose} />
        <Identity id={headingId} tabIndex={-1}><AccountIdentity accountId={accountId} /></Identity>
        <div className="d-flex flex-wrap gap-2">
          <Badge pill bg="primary">{PROFILE_STAGES.cyborg.name}</Badge>
          <Badge pill bg="danger">Strikes: {strikes}</Badge>
        </div>
        <Address>{accountId}</Address>
        <ProfileButton variant="link" onClick={onViewProfile}>
          View Profile <FaArrowRight aria-hidden="true" />
        </ProfileButton>
      </Details>
    </Card>
  )
}

const Card = styled.section`
  display: grid;
  grid-template-columns: minmax(100px, 2fr) minmax(0, 3fr);
  overflow: hidden;
  border: 1px solid ${(props) => props.theme.colors.lightGrey};
  border-radius: 12px;
  background: ${(props) => props.theme.colors.darkGrey};
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
`

const Artwork = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(props) => props.theme.colors.black};

  > img {
    width: 100%;
    height: 100%;
    max-height: none;
    border-radius: 0;
    object-fit: cover;
  }
`

const Details = styled.div`
  position: relative;
  min-width: 0;
  padding: 20px 16px 12px;
`

const Dismiss = styled(CloseButton)`
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 8px;
  font-size: 10px;
`

const Identity = styled.h2`
  font-size: 1rem;
  padding-right: 24px;
  margin-bottom: 10px;
  overflow-wrap: anywhere;
  font-weight: 600;

  > div {
    justify-content: flex-start !important;
  }
`

const Address = styled.p`
  margin: 14px 0 8px;
  font-size: 12px;
  overflow-wrap: anywhere;
  color: ${(props) => props.theme.colors.grey};
`

const ProfileButton = styled(Button)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  font-size: 14px;
  text-decoration: none;
  color: ${(props) => props.theme.colors.white};

  &:hover, &:focus-visible {
    color: ${(props) => props.theme.colors.secondary};
  }
`
