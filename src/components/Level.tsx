import { Badge } from 'react-bootstrap'
import styled from 'styled-components'
import { useAccount } from '@/account/AccountContext'
import { PROFILE_LEVELS, PROFILE_STAGES, type ProfileLevel } from '@/account/profile'
import { LoadingSpinner } from '@/pages/explore/components/LoadingSpinner'

const Level = ({ level: selectedLevel }: { level?: ProfileLevel }) => {
  const { level: accountLevel, isLevelLoading } = useAccount()
  const level = selectedLevel ?? accountLevel
  const stage = PROFILE_STAGES[level]

  if (!selectedLevel && isLevelLoading) return <LoadingSpinner />

  return (
    <LevelCard>
      <Badge pill bg="secondary" text="dark">Step {PROFILE_LEVELS.indexOf(level) + 1}</Badge>
      <CanaryImg src={stage.canary} alt={`${stage.name} journey canary`} />
      <h2>{stage.name}</h2>
    </LevelCard>
  )
}

const LevelCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  padding: 24px;
  border-radius: 32px;
  background: ${(props) => props.theme.colors.black};
  border: 1px solid ${(props) => props.theme.colors.lightGrey};
  min-height: 280px;
`

const CanaryImg = styled.img`
  display: block;
  max-width: 100%;
  height: auto;
`

export { Level }
