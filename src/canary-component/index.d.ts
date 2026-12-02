import type { FC } from 'react'

export type ModelNode = {
  hash: string
  name: string
  level?: string
}

export type ModelConfig = Record<string, unknown>

export type InteractiveModelProps = {
  objectUrl?: string
  nodes?: ModelNode[]
  config?: ModelConfig
  selectedNodeId?: string | null
  onNodeSelect?: (hash: string | null) => void
  onNodeHover?: (hash: string | null) => void
  ariaLabel?: string
}

export const InteractiveModel: FC<InteractiveModelProps>

export const defaultConfig: {
  canary: ModelConfig
  gil: ModelConfig
}
