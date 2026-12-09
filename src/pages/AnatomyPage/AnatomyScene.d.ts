import type { FC } from 'react'
import type { HeatSource, Placement } from './anatomy'

export type AnatomySceneProps = {
  placements: Placement[]
  hoveredId: string | null
  selectedId: string | null
  // The patches that glow on the marble.
  heat: HeatSource[]
  // Turn the statue until this placement faces the viewer.
  focus: Placement | null
  autoRotate: boolean
  ariaLabel: string
  onInteract: () => void
  onHover: (address: string | null) => void
  onSelect: (address: string | null) => void
}

export const AnatomyScene: FC<AnatomySceneProps>
