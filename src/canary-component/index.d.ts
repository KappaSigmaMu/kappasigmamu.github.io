import type { FC } from 'react'
import type { CanaryState } from './canaryMoves'
import type { HeatSource, Placement } from '@/pages/AnatomyPage/anatomy'

export type { CanaryState }

export type ModelNode = {
  hash: string
  name: string
  level?: string
}

export type ModelConfig = Record<string, unknown>

export type VisualizationMode = '2d' | '3d' | 'david'

// 2D and David always route through 3D. Leaving David for 3D is not a rewind: it is its own
// return flight, while '3d->david' stays the canonical key for the journey in both directions.
export type VisualizationPhase =
  | VisualizationMode
  | '2d->3d'
  | '3d->david'
  | '3d->2d'
  | 'david->3d'

export type InteractiveModelProps = {
  objectUrl?: string
  nodes?: ModelNode[]
  config?: ModelConfig
  selectedNodeId?: string | null
  onNodeSelect?: (hash: string | null) => void
  onNodeHover?: (hash: string | null) => void
  ariaLabel?: string
}

export type CanarySurface = 'wireframe' | 'solid' | 'realistic'
/** 'none' holds the bird still; the rest are clips of the rigged canary GLB. */
export type CanaryAnimation =
  | 'none' | 'idle' | 'walk' | 'hop' | 'takeoff' | 'flap' | 'glide' | 'bound' | 'land'
  | 'bank_left' | 'bank_right'

export type HomeStageLook = {
  surface: CanarySurface
  animation: CanaryAnimation
  lighting: 'storm' | 'studio' | 'noir' | 'neon' | 'sunset' | 'aurora' | 'spotlight'
  lightIntensity: number
  floor: 'water' | 'rings' | 'square' | 'dots' | 'off'
  particles: boolean
  palette2d: 'paper' | 'blueprint' | 'neon'
  lines2d: 'fine' | 'bold' | 'none'
  davidLighting: 'gallery' | 'neon' | 'noir'
  quality: 'low' | 'medium' | 'max'
  /** Wireframe rendering: see-through, occluded by the body, or reflected. */
  wireStyle: 'xray' | 'hidden-line' | 'mirror'
  /** Bump to make the perched canary hop. */
  pokeNonce: number
  /** Bump for a glitch burst: the whole 3D view, or the perched canary on David. */
  glitchNonce: number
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
  look: HomeStageLook
  /** Clips the loaded rigged canary can play; empty until it loads. */
  onAnimationsChange?: (animations: CanaryAnimation[]) => void
  /** The rigged canary's animator state as it changes; null while the rig is not loaded. */
  onAnimationStateChange?: (state: CanaryState | null) => void
  /** The settled 3D or David scene stayed under 36 FPS for a few seconds at this quality. */
  onSlow?: (quality: HomeStageLook['quality']) => void
  ariaLabel?: string
}

export const InteractiveModel: FC<InteractiveModelProps>
export const HomeStage: FC<HomeStageProps>

export const defaultConfig: {
  canary: ModelConfig
  gil: ModelConfig
}
