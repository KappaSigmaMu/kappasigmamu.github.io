import { Badge } from 'react-bootstrap'
import styled from 'styled-components'
import { JourneyCanary } from './JourneyCanary'
import { journeyStep, PROFILE_STAGES, type ProfileLevel } from '@/account/profile'

const Level = ({ level, current }: { level: ProfileLevel; current: boolean }) => (
  <LevelCard>
    <Badge pill bg="secondary" text="dark">
      Step {journeyStep(level)}{level === 'defender' && ' · Challenge'}
    </Badge>
    <JourneyCanary level={level} current={current} />
    <h2>{PROFILE_STAGES[level].name}</h2>
  </LevelCard>
)

const LevelCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 24px;
  border-radius: 12px;
  background: ${(props) => props.theme.colors.black};
  border: 1px solid ${(props) => props.theme.colors.lightGrey};
  min-height: 280px;
`

export { Level }
