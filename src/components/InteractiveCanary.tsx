import { Component, type ReactNode, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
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
  const cardRef = useRef<HTMLDivElement>(null)
  const hoverTimer = useRef<number | null>(null)
  const pointerX = useRef(0)
  const focusOnSelection = useRef(false)
  const cardHasFocus = useRef(false)
  const instructionsId = useId()
  const [cardSide, setCardSide] = useState<'left' | 'right'>('right')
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

  const cancelHide = useCallback(() => {
    if (hoverTimer.current !== null) {
      clearTimeout(hoverTimer.current)
      hoverTimer.current = null
    }
  }, [])

  useEffect(() => cancelHide, [cancelHide])

  const restoreFocus = useCallback(() => {
    if (cardHasFocus.current || cardRef.current?.contains(document.activeElement)) {
      modelAreaRef.current?.focus({ preventScroll: true })
      cardHasFocus.current = false
    }
  }, [])

  const hideHover = useCallback(() => {
    cancelHide()
    if (selectedId) return
    hoverTimer.current = window.setTimeout(() => {
      restoreFocus()
      setHoveredId(null)
      hoverTimer.current = null
    }, 250)
  }, [cancelHide, restoreFocus, selectedId])

  const hoverNode = useCallback((hash: string | null) => {
    if (hash === null) {
      hideHover()
      return
    }
    cancelHide()
    if (!selectedId) {
      const rect = modelAreaRef.current?.getBoundingClientRect()
      if (rect) setCardSide(pointerX.current < rect.left + rect.width / 2 ? 'right' : 'left')
    }
    setHoveredId(hash)
  }, [cancelHide, hideHover, selectedId])

  const clearPreview = useCallback(() => {
    cancelHide()
    restoreFocus()
    setSelectedId(null)
    setHoveredId(null)
  }, [cancelHide, restoreFocus])

  useEffect(() => {
    const members = memberEntries.data
    if (!members) return
    if (selectedId && !members.some(({ accountId }) => accountId === selectedId)) {
      restoreFocus()
      setSelectedId(null)
    }
    if (hoveredId && !members.some(({ accountId }) => accountId === hoveredId)) {
      cancelHide()
      setHoveredId(null)
    }
  }, [memberEntries.data, selectedId, hoveredId, cancelHide, restoreFocus])

  useEffect(() => {
    if (selectedId && focusOnSelection.current) {
      cardRef.current?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
      focusOnSelection.current = false
    }
  }, [selectedId])

  useEffect(() => {
    if (!previewId) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') clearPreview()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [previewId, clearPreview])

  const selectNode = useCallback((hash: string | null) => {
    if (hash === null) {
      clearPreview()
      return
    }
    cancelHide()
    const rect = modelAreaRef.current?.getBoundingClientRect()
    if (rect) setCardSide(pointerX.current < rect.left + rect.width / 2 ? 'right' : 'left')
    focusOnSelection.current = true
    if (hash === selectedId) {
      cardRef.current?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
      focusOnSelection.current = false
    }
    setSelectedId(hash)
  }, [cancelHide, clearPreview, selectedId])

  return (
    <>
      <ModelArea
        ref={modelAreaRef}
        tabIndex={0}
        role="group"
        aria-label="Interactive Canary: Kappa Sigma Mu members"
        aria-describedby={instructionsId}
        onPointerMoveCapture={(event) => { pointerX.current = event.clientX }}
        onKeyDown={(event) => {
          if (document.activeElement !== event.currentTarget) return
          const direction = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1
            : ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 0
          if (!direction) return
          event.preventDefault()
          if (!nodes.length) return
          cancelHide()
          focusOnSelection.current = false
          setCardSide('right')
          const current = nodes.findIndex(({ hash }) => hash === selectedId)
          const next = current === -1 ? (direction === 1 ? 0 : nodes.length - 1)
            : (current + direction + nodes.length) % nodes.length
          setSelectedId(nodes[next].hash)
        }}
      >
        <p id={instructionsId} className="visually-hidden">
          Use the arrow keys to select members. Press Escape to dismiss the preview.
          Tab to the preview to view a member&apos;s profile.
        </p>
        <p role="status" aria-live="polite" aria-atomic="true" className="visually-hidden">
          {selectedId && `Selected member: ${selectedId}`}
        </p>
        <ModelErrorBoundary>
          <InteractiveModel
            objectUrl="/static/canary.glb"
            config={config}
            nodes={nodes}
            selectedNodeId={selectedId}
            onNodeHover={hoverNode}
            onNodeSelect={selectNode}
          />
        </ModelErrorBoundary>
      {preview && (
        <CardPosition
          ref={cardRef}
          $side={cardSide}
          onPointerEnter={cancelHide}
          onPointerLeave={hideHover}
          onFocusCapture={() => { cardHasFocus.current = true }}
          onBlurCapture={(event) => {
            cardHasFocus.current = event.currentTarget.contains(event.relatedTarget as Node | null)
          }}
        >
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
      </ModelArea>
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

const CardPosition = styled.div<{ $side: 'left' | 'right' }>`
  position: absolute;
  z-index: 2;
  top: 50%;
  left: ${({ $side }) => $side === 'left' ? '16px' : 'auto'};
  right: ${({ $side }) => $side === 'right' ? '16px' : 'auto'};
  width: min(440px, calc(50% - 32px));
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
