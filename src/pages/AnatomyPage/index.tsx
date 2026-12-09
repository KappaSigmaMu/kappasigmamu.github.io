import { Component, type ReactNode, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { Alert, Button, Spinner } from 'react-bootstrap'
import styled from 'styled-components'
import { HIGH_CONFIDENCE, LOW_CONFIDENCE, heatSources, loadAnatomy } from './anatomy'
import { AnatomyCard } from './AnatomyCard'
import { AnatomyScene } from './AnatomyScene'
import { useChainQuery } from '@/chain/hooks'
import { AccountDetailsOffcanvas } from '@/components/AccountDetailsOffcanvas'

const MODEL_SOURCE = 'https://commons.wikimedia.org/wiki/File:David_(Michelangelo).stl'
const MODEL_LICENSE = 'https://creativecommons.org/licenses/by-sa/4.0/'

class SceneErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  public state = { hasError: false }

  public static getDerivedStateFromError() {
    return { hasError: true }
  }

  public render() {
    return this.state.hasError
      ? <Notice><Alert variant="warning">The 3D view is unavailable on this device.</Alert></Notice>
      : this.props.children
  }
}

export function AnatomyPage() {
  const anatomy = useChainQuery(loadAnatomy, [])
  const modelAreaRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const hoverTimer = useRef<number | null>(null)
  const pointerX = useRef(0)
  const instructionsId = useId()
  const [cardSide, setCardSide] = useState<'left' | 'right'>('right')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const [detailsId, setDetailsId] = useState<string | null>(null)
  const [interacted, setInteracted] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  )

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Keyboard order: head to toe, most confident first within an area.
  const placements = useMemo(() => {
    if (!anatomy.data) return []
    const order = Object.keys(anatomy.data.regions)
    return [...anatomy.data.placements].sort(
      (a, b) => order.indexOf(a.region) - order.indexOf(b.region) || b.p - a.p
    )
  }, [anatomy.data])
  const previewId = selectedId ?? hoveredId
  const preview = placements.find(({ address }) => address === previewId)
  const focus = placements.find(({ address }) => address === focusId) ?? null
  const heat = useMemo(
    () => (preview && anatomy.data ? heatSources(preview, anatomy.data.regions) : []),
    [preview, anatomy.data]
  )

  const cancelHide = useCallback(() => {
    if (hoverTimer.current !== null) {
      clearTimeout(hoverTimer.current)
      hoverTimer.current = null
    }
  }, [])

  useEffect(() => cancelHide, [cancelHide])

  const placeCard = useCallback(() => {
    const rect = modelAreaRef.current?.getBoundingClientRect()
    if (rect) setCardSide(pointerX.current < rect.left + rect.width / 2 ? 'right' : 'left')
  }, [])

  const hideHover = useCallback(() => {
    cancelHide()
    hoverTimer.current = window.setTimeout(() => {
      setHoveredId(null)
      hoverTimer.current = null
    }, 250)
  }, [cancelHide])

  const hoverMarker = useCallback((address: string | null) => {
    if (address === null) {
      hideHover()
      return
    }
    cancelHide()
    if (!selectedId) placeCard()
    setHoveredId(address)
  }, [cancelHide, hideHover, placeCard, selectedId])

  const clearPreview = useCallback(() => {
    cancelHide()
    if (cardRef.current?.contains(document.activeElement)) modelAreaRef.current?.focus({ preventScroll: true })
    setSelectedId(null)
    setHoveredId(null)
    setFocusId(null)
  }, [cancelHide])

  const selectMarker = useCallback((address: string | null) => {
    if (address === null) {
      clearPreview()
      return
    }
    cancelHide()
    placeCard()
    setFocusId(null)
    setSelectedId(address)
  }, [cancelHide, clearPreview, placeCard])

  const interact = useCallback(() => setInteracted(true), [])

  useEffect(() => {
    if (!previewId) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') clearPreview()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [previewId, clearPreview])

  return (
    <Stage>
      <Introduction>
        <h1>ANATOMY OF THE INK</h1>
      </Introduction>
      <ModelArea
        ref={modelAreaRef}
        tabIndex={0}
        role="group"
        aria-label="Interactive anatomy: Proof-of-Ink tattoos on the body"
        aria-describedby={instructionsId}
        onPointerMoveCapture={(event) => { pointerX.current = event.clientX }}
        onKeyDown={(event) => {
          if (document.activeElement !== event.currentTarget) return
          const direction = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1
            : ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 0
          if (!direction) return
          event.preventDefault()
          if (!placements.length) return
          cancelHide()
          setCardSide('right')
          const current = placements.findIndex(({ address }) => address === selectedId)
          const next = current === -1 ? (direction === 1 ? 0 : placements.length - 1)
            : (current + direction + placements.length) % placements.length
          setInteracted(true)
          setSelectedId(placements[next].address)
          setFocusId(placements[next].address)
        }}
      >
        <p id={instructionsId} className="visually-hidden">
          Use the arrow keys to step through the tattoos. Press Escape to dismiss the preview.
          Tab to the preview to view a member&apos;s profile.
        </p>
        <p role="status" aria-live="polite" aria-atomic="true" className="visually-hidden">
          {selectedId && preview && anatomy.data
            && `Selected tattoo of ${selectedId}: ${anatomy.data.regions[preview.region].label}`}
        </p>
        <SceneFrame>
          {anatomy.error ? (
            <Notice>
              <Alert variant="warning">
                <p>The tattoo map could not be loaded.</p>
                <Button variant="outline-light" onClick={anatomy.refetch}>Retry</Button>
              </Alert>
            </Notice>
          ) : !anatomy.data ? (
            <Notice>
              <Spinner animation="border" role="status" variant="primary">
                <span className="visually-hidden">Loading the tattoo map</span>
              </Spinner>
            </Notice>
          ) : (
            <SceneErrorBoundary>
              <AnatomyScene
                ariaLabel="Michelangelo's David marked with Proof-of-Ink tattoo placements"
                placements={placements}
                hoveredId={hoveredId}
                selectedId={selectedId}
                heat={heat}
                focus={focus}
                autoRotate={!interacted && !previewId}
                onInteract={interact}
                onHover={hoverMarker}
                onSelect={selectMarker}
              />
            </SceneErrorBoundary>
          )}
        </SceneFrame>
        <Legend>
          <span>Placement confidence</span>
          <ScaleRow><span>low</span><Scale aria-hidden="true" /><span>high</span></ScaleRow>
          <span>
            Model: <a href={MODEL_SOURCE} target="_blank" rel="noopener noreferrer">David, Scan the World</a>
            {' '}(<a href={MODEL_LICENSE} target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>)
          </span>
        </Legend>
        {preview && anatomy.data && (
          <CardPosition
            ref={cardRef}
            $side={cardSide}
            onPointerEnter={cancelHide}
            onPointerLeave={() => { if (!selectedId) hideHover() }}
          >
            <AnatomyCard
              placement={preview}
              regions={anatomy.data.regions}
              onClose={clearPreview}
              onViewProfile={() => {
                setDetailsId(preview.address)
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
    </Stage>
  )
}

const Stage = styled.main`
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: calc(100vh - 64px);
  height: calc(100dvh - 64px);
  overflow: hidden;

  @media (max-width: 991.98px) {
    height: calc(100vh - 56px);
    height: calc(100dvh - 56px);
  }
`

const Introduction = styled.div`
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  padding: 28px 16px 0;
  text-align: center;
  pointer-events: none;

  h1 {
    margin: 0;
    font-size: clamp(24px, 3vw, 36px);
  }

  @media (max-width: 768px) {
    padding-top: 16px;
  }
`

// On phones the legend and the card sit below the statue, so neither covers a mark.
const ModelArea = styled.div`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  width: 100%;

  canvas {
    touch-action: none;
  }
`

const SceneFrame = styled.div`
  flex: 1;
  min-height: 0;
`

const Notice = styled.div`
  display: flex;
  height: 100%;
  padding: 24px;
  align-items: center;
  justify-content: center;
`

const CardPosition = styled.div<{ $side: 'left' | 'right' }>`
  position: absolute;
  z-index: 2;
  top: 50%;
  left: ${({ $side }) => $side === 'left' ? '16px' : 'auto'};
  right: ${({ $side }) => $side === 'right' ? '16px' : 'auto'};
  width: min(480px, calc(50% - 32px));
  transform: translateY(-50%);

  @media (max-width: 768px) {
    position: static;
    flex-shrink: 0;
    width: auto;
    margin: 0 12px 12px;
    transform: none;
  }
`

const Legend = styled.div`
  position: absolute;
  z-index: 1;
  left: 16px;
  bottom: 16px;
  display: flex;
  width: 200px;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: ${(props) => props.theme.colors.grey};

  a {
    color: inherit;
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    position: static;
    flex-shrink: 0;
    flex-flow: row wrap;
    width: auto;
    padding: 0 12px 8px;
    justify-content: center;
    gap: 2px 12px;
    font-size: 11px;
  }
`

const ScaleRow = styled.span`
  display: flex;
  min-width: 120px;
  align-items: center;
  gap: 6px;
`

const Scale = styled.span`
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(90deg, ${LOW_CONFIDENCE}, ${HIGH_CONFIDENCE});
`
