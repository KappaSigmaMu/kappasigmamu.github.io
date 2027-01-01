import { useId } from 'react'
import { Badge, CloseButton } from 'react-bootstrap'
import { FaArrowRight } from 'react-icons/fa6'
import styled from 'styled-components'
import { type Anatomy, percent, type Placement, sideLabel } from '@/canary-component/home/anatomy'
import { useSociety } from '@/chain/society/SocietyContext'
import { AccountIdentity } from '@/components/AccountIdentity'
import { AccountProofOfInk } from '@/components/AccountProofOfInk'

type AnatomyCardProps = {
  placement: Placement
  regions: Anatomy['regions']
  onClose: () => void
  onViewProfile: () => void
}

export function AnatomyCard({ placement, regions, onClose, onViewProfile }: AnatomyCardProps) {
  const headingId = useId()
  const { memberEntries, suspendedMembers } = useSociety()
  const { address, p, lo, hi, alts } = placement
  const member = memberEntries.data?.find(({ accountId }) => accountId === address)?.member
  const status = member ? 'Member'
    : suspendedMembers.data?.includes(address) ? 'Suspended'
      : memberEntries.data && suspendedMembers.data ? 'Former member' : null
  const interval = `${Math.round(lo * 100)}–${percent(hi)}`

  return (
    <Card data-testid="anatomy-card" role="region" aria-labelledby={headingId}>
      <Artwork>
        <AccountProofOfInk accountId={address} />
      </Artwork>
      <Details>
        <Dismiss aria-label="Close" variant="white" onClick={onClose} />
        <Identity id={headingId} tabIndex={-1}><AccountIdentity accountId={address} /></Identity>
        <div className="d-flex flex-wrap gap-2">
          {status && <Badge pill bg={member ? 'primary' : 'secondary'}>{status}</Badge>}
          {member && <Badge pill bg="danger">Strikes: {member.strikes}</Badge>}
        </div>
        <Area>
          {regions[placement.region].label} <span>· {sideLabel(placement)}</span>
        </Area>
        <Confidence>
          <strong>{percent(p)}</strong> confident <span>· 95% CI {interval}</span>
        </Confidence>
        <Track role="img" aria-label={`Placement confidence ${percent(p)}, 95% confidence interval ${interval}`}>
          <Band style={{ left: percent(lo), width: `${Math.max((hi - lo) * 100, 1)}%` }} />
          <Tick style={{ left: percent(p) }} />
        </Track>
        {alts.length > 0 && (
          <Fine>Or: {alts.map(([region, value]) => `${regions[region].label} ${percent(value)}`).join(', ')}</Fine>
        )}
        <ProfileButton type="button" onClick={onViewProfile}>
          View Profile <FaArrowRight aria-hidden="true" />
        </ProfileButton>
      </Details>
    </Card>
  )
}

const Card = styled.section`
  display: grid;
  grid-template-columns: minmax(100px, 2fr) minmax(0, 3fr);
  max-height: calc(100vh - 220px);
  overflow: hidden;
  border: 1px solid ${(props) => props.theme.colors.lightGrey};
  border-radius: 12px;
  background: ${(props) => props.theme.colors.darkGrey};
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);

  /* One height on phones: the statue above keeps its size from one tattoo to the next. */
  @media (max-width: 768px) {
    grid-template-columns: minmax(96px, 1fr) minmax(0, 2fr);
    height: 228px;
  }
`

const Artwork = styled.div`
  display: flex;
  min-height: 0;
  padding: 8px;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  text-align: center;
  background: ${(props) => props.theme.colors.black};

  p {
    margin: 0;
  }

  img {
    max-height: 100%;
    object-fit: contain;
  }
`

const Details = styled.div`
  position: relative;
  min-width: 0;
  padding: 20px 16px 12px;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 14px 12px 8px;
  }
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

  @media (max-width: 768px) {
    margin-bottom: 8px;
    font-size: 14px;
  }
`

const Area = styled.p`
  margin: 14px 0 2px;
  font-size: 1rem;
  font-weight: 600;

  span {
    font-weight: 400;
    color: ${(props) => props.theme.colors.grey};
  }

  @media (max-width: 768px) {
    margin-top: 10px;
    font-size: 14px;
  }
`

const Confidence = styled.p`
  margin: 0 0 6px;
  font-size: 14px;

  strong {
    color: ${(props) => props.theme.colors.primary};
  }

  span {
    color: ${(props) => props.theme.colors.grey};
  }

  @media (max-width: 768px) {
    font-size: 13px;
  }
`

const Track = styled.div`
  position: relative;
  height: 8px;
  margin-bottom: 8px;
  border-radius: 4px;
  background: ${(props) => props.theme.colors.black};
`

const Band = styled.span`
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 4px;
  background: ${(props) => props.theme.colors.primary};
  opacity: 0.55;
`

const Tick = styled.span`
  position: absolute;
  top: -3px;
  bottom: -3px;
  width: 2px;
  margin-left: -1px;
  background: ${(props) => props.theme.colors.white};
`

const Fine = styled.p`
  margin: 0 0 6px;
  font-size: 12px;
  color: ${(props) => props.theme.colors.grey};
`

const ProfileButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  border: 0;
  background: none;
  font-size: 14px;
  color: ${(props) => props.theme.colors.white};

  &:hover, &:focus-visible {
    color: ${(props) => props.theme.colors.secondary};
  }
`
