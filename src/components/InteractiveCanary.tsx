import { Component, type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'
import { isMobile } from 'react-device-detect'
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
  ...(isMobile ? { cameraPosition: [3, 0.5, 3] } : {})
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
      <ModelArea>
        <ModelErrorBoundary>
          <InteractiveModel
            objectUrl="/static/canary.glb"
            config={canaryConfig}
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
  position: absolute;
  inset: 0;
`

const FallbackCanary = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  padding: 160px 24px 24px;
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
