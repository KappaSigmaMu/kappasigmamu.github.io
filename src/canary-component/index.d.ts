import type { FC } from 'react'
import type { HeatSource, Placement } from '@/pages/AnatomyPage/anatomy'

export type ModelNode = {
  hash: string
  name: string
  level?: string
}

export type ModelConfig = Record<string, unknown>

export type VisualizationMode = '2d' | '3d' | 'david'

// Steps play forwards around the cycle; the reversed names are those steps rewinding.
export type VisualizationPhase =
  | VisualizationMode
  | '2d->3d'
  | '3d->david'
  | 'david->2d'
  | '3d->2d'
  | 'david->3d'
  | '2d->david'

export type InteractiveModelProps = {
  objectUrl?: string
  nodes?: ModelNode[]
  config?: ModelConfig
  selectedNodeId?: string | null
  onNodeSelect?: (hash: string | null) => void
  onNodeHover?: (hash: string | null) => void
  ariaLabel?: string
}

export type HomeStageProps = {
  mode: VisualizationMode
  reducedMotion?: boolean
  /** Pixels the canvas extends above the stage, behind the intro; the scene is framed below them. */
  bleedTop?: number
  nodes?: ModelNode[]
  selectedNodeId?: string | null
  onNodeHover?: (hash: string | null) => void
  onNodeSelect?: (hash: string | null) => void
  placements?: Placement[]
  heat?: HeatSource[]
  davidFocus?: Placement | null
  davidAutoRotate?: boolean
  davidHoveredId?: string | null
  davidSelectedId?: string | null
  onDavidHover?: (address: string | null) => void
  onDavidSelect?: (address: string | null) => void
  onDavidInteract?: () => void
  onPhaseChange?: (phase: VisualizationPhase) => void
  ariaLabel?: string
}

export const InteractiveModel: FC<InteractiveModelProps>
export const HomeStage: FC<HomeStageProps>

export const defaultConfig: {
  canary: ModelConfig
  gil: ModelConfig
}
