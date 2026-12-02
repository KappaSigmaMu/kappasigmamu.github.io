import { Component, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import styled from 'styled-components'
import { InteractiveModel, defaultConfig, type ModelConfig } from '@/canary-component'
import { useSociety } from '@/chain/society/SocietyContext'
import { AccountDetailsOffcanvas } from '@/components/AccountDetailsOffcanvas'
import { MemberPreviewCard } from '@/components/MemberPreviewCard'
import StaticCanary from '@/static/grid-canary-red.png'

const canaryConfig: ModelConfig = {
  ...defaultConfig.canary,
  objectUrl: '/static/canary.glb',
  nodeCoords: 'canary.geometry.attributes.position',
  cameraFov: 35
}

class ModelErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  public state = { hasError: false }

  public static getDerivedStateFromError() {
    return { hasError: true }
  }

  public render() {
    return this.state.hasError
      ? <FallbackCanary src={StaticCanary} alt="Kappa Sigma Mu canary" />
      : this.props.children
  }
}

export function InteractiveCanary() {
  const { memberEntries } = useSociety()
  const modelAreaRef = useRef<HTMLDivElement>(null)
  const [aspect, setAspect] = useState(1)
  const config = useMemo(() => {
    const distance = Math.max(2.1, 2.6 / aspect)
    const widthLimitedDistance = distance - 2.1
    const targetPosition = [
      -0.06 + 0.02 * widthLimitedDistance,
      0.35 - 0.2 * widthLimitedDistance,
      0.16 - 0.03 * widthLimitedDistance
    ]
    return {
      ...canaryConfig,
      targetPosition,
      gridPosition: [
        0,
        targetPosition[1] + 0.299 * distance - 0.3 - 0.45 * widthLimitedDistance,
        0.28
      ],
      cameraPosition: [
        targetPosition[0] + 0.776 * distance,
        targetPosition[1] + 0.299 * distance,
        targetPosition[2] + 0.555 * distance
      ]
    }
  }, [aspect])

  useEffect(() => {
    const area = modelAreaRef.current
    if (!area) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width && height) setAspect(width / height)
    })
    observer.observe(area)
    return () => observer.disconnect()
  }, [])

  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [detailsId, setDetailsId] = useState<string | null>(null)
  const nodes = useMemo(() => (memberEntries.data ?? []).map(({ accountId }) => ({
    hash: accountId,
    name: 'Unknown',
    level: 'cyborg'
  })), [memberEntries.data])
  const previewId = selectedId ?? hoveredId
  const preview = memberEntries.data?.find(({ accountId }) => accountId === previewId)

  const clearPreview = useCallback(() => {
    setSelectedId(null)
    setHoveredId(null)
  }, [])

  useEffect(() => {
    if (!previewId) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') clearPreview()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [previewId, clearPreview])

  const selectNode = useCallback((hash: string | null) => {
    setSelectedId(hash)
    if (hash === null) setHoveredId(null)
  }, [])

  return (
    <>
      <ModelArea ref={modelAreaRef}>
        <ModelErrorBoundary>
          <InteractiveModel
            objectUrl="/static/canary.glb"
            config={config}
            nodes={nodes}
            selectedNodeId={selectedId}
            onNodeHover={setHoveredId}
            onNodeSelect={selectNode}
            ariaLabel="Interactive Canary: Kappa Sigma Mu members"
          />
        </ModelErrorBoundary>
      </ModelArea>
      {preview && (
        <CardPosition>
          <MemberPreviewCard
            accountId={preview.accountId}
            strikes={preview.member.strikes}
            onClose={clearPreview}
            onViewProfile={() => {
              setDetailsId(preview.accountId)
              clearPreview()
            }}
          />
        </CardPosition>
      )}
      {detailsId && (
        <AccountDetailsOffcanvas
          accountId={detailsId}
          show
          onClose={() => setDetailsId(null)}
          placement="start"
        />
      )}
    </>
  )
}

const ModelArea = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
`

const FallbackCanary = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  padding: 16px 24px 24px;
  object-fit: contain;
`

const CardPosition = styled.div`
  position: absolute;
  z-index: 2;
  top: 50%;
  left: 40%;
  width: min(440px, calc(60% - 24px));
  transform: translateY(-50%);

  @media (max-width: 768px) {
    top: auto;
    bottom: 16px;
    left: 16px;
    right: 16px;
    width: auto;
    transform: none;
  }
`
