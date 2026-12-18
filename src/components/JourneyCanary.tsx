import styled, { keyframes } from 'styled-components'
import { PROFILE_STAGES, type ProfileLevel } from '@/account/profile'

// Breast position as a percentage of each unmirrored 5:4 crop.
const vertices: Record<ProfileLevel, [number, number]> = {
  human: [77.5, 42.5],
  bidder: [74.9, 43.875],
  candidate: [70.9, 44.25],
  cyborg: [72.8, 67.75],
  defender: [39.7, 51.625],
  ranked: [67.1, 38.375]
}

type Props = {
  level: ProfileLevel
  current: boolean
  waypoint?: boolean
  thumbnail?: boolean
}

export const JourneyCanary = ({ level, current, waypoint, thumbnail }: Props) => {
  const stage = PROFILE_STAGES[level]
  const [x, y] = vertices[level]
  const mirror = waypoint && (level === 'bidder' || level === 'cyborg')
  return (
    <Artwork data-artwork={level} $thumbnail={thumbnail}>
      <img
        src={stage.canary}
        alt={thumbnail ? '' : `${stage.name} journey canary`}
        loading="lazy"
        style={mirror ? { transform: 'scaleX(-1)' } : undefined}
      />
      {(waypoint || current) && (
        <Node
          data-waypoint={level}
          data-current={current}
          aria-hidden="true"
          style={{ left: `${mirror ? 100 - x : x}%`, top: `${y}%` }}
        />
      )}
    </Artwork>
  )
}

const pulse = keyframes`
  from { opacity: 0.9; transform: scale(1); }
  to { opacity: 0; transform: scale(3); }
`

const Node = styled.span`
  position: absolute;
  z-index: 2;
  transform: translate(-50%, -50%);
  width: var(--node, 12px);
  aspect-ratio: 1;
  background: ${(props) => props.theme.colors.primary};
  border: 2px solid white;
  border-radius: 50%;
  box-shadow: 0 0 0 2px #111820;

  &[data-current='true'] {
    background: ${(props) => props.theme.colors.secondary};
    border-color: #111820;
    box-shadow: 0 0 0 2px white;
    &::after {
      content: '';
      position: absolute;
      inset: -5px;
      border: 1px solid ${(props) => props.theme.colors.secondary};
      border-radius: inherit;
      @media (prefers-reduced-motion: no-preference) { animation: ${pulse} 2.2s ease-out infinite; }
    }
  }
`

const Artwork = styled.span<{ $thumbnail?: boolean }>`
  grid-area: art;
  position: relative;
  display: block;
  align-self: center;
  width: ${(props) => props.$thumbnail ? 'var(--thumbnail, 92px)' : 'min(90%, 387px)'};
  aspect-ratio: 5 / 4;
  margin-inline: auto;
  ${(props) => props.$thumbnail && '--node: 7px; margin: 0;'}
  img { width: 100%; height: 100%; object-fit: contain; display: block; }

  &[data-artwork='defender'] {
    max-width: 225px;
    background: radial-gradient(ellipse, rgba(1, 255, 255, 0.08), transparent 70%);
    &::before {
      content: '';
      position: absolute;
      inset: -6%;
      border: 1px solid ${(props) => props.theme.colors.secondary};
      clip-path: polygon(evenodd,
        0 0, 100% 0, 100% 100%, 0 100%, 0 0,
        0 12%, 10% 12%, 10% 0, 90% 0, 90% 12%, 100% 12%,
        100% 88%, 90% 88%, 90% 100%, 10% 100%, 10% 88%, 0 88%, 0 12%
      );
    }
    ${Node}:not([data-current='true']) {
      background: #111820;
      border-color: ${(props) => props.theme.colors.secondary};
    }
  }
`
