import {
  Component, type ReactNode, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState
} from 'react'
import { Overlay, Popover } from 'react-bootstrap'
import { FaQuestion, FaRotate } from 'react-icons/fa6'
import styled from 'styled-components'
import {
  type CanaryAnimation,
  type CanaryState,
  HomeStage,
  type HomeStageLook,
  type VisualizationMode,
  type VisualizationPhase
} from '@/canary-component'
import { settleMove } from '@/canary-component/canaryMoves'
import { HIGH_CONFIDENCE, heatSources, loadAnatomy } from '@/canary-component/home/anatomy'
import { useChainQuery } from '@/chain/hooks'
import { useSociety } from '@/chain/society/SocietyContext'
import { AccountDetailsOffcanvas } from '@/components/AccountDetailsOffcanvas'
import { AnatomyCard } from '@/components/AnatomyCard'
import { MemberPreviewCard } from '@/components/MemberPreviewCard'
import { type Backdrop, DEFAULT_LOOK, ViewStudio } from '@/components/ViewStudio'
import StaticCanary from '@/static/grid-canary-red.png'

const MODES: readonly VisualizationMode[] = ['2d', '3d', 'david']
const MODE_LABELS: Record<VisualizationMode, string> = {
  '2d': '2D',
  '3d': '3D',
  david: 'David'
}
const MODEL_SOURCE = 'https://commons.wikimedia.org/wiki/File:David_(Michelangelo).stl'
const MODEL_LICENSE = 'https://creativecommons.org/licenses/by-sa/4.0/'

const nextModeOf = (mode: VisualizationMode): VisualizationMode =>
  MODES[(MODES.indexOf(mode) + 1) % MODES.length]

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
  const anatomy = useChainQuery(loadAnatomy, [])
  const modelAreaRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const hoverTimer = useRef<number | null>(null)
  const pointerX = useRef(0)
  const focusOnSelection = useRef(false)
  const cardHasFocus = useRef(false)
  const instructionsId = useId()

  const [mode, setMode] = useState<VisualizationMode>('3d')
  const [phase, setPhase] = useState<VisualizationPhase>('3d')
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  )
  const [cardSide, setCardSide] = useState<'left' | 'right'>('right')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [davidFocusId, setDavidFocusId] = useState<string | null>(null)
  const [davidInteracted, setDavidInteracted] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  )
  const [detailsId, setDetailsId] = useState<string | null>(null)
  const [look, setLook] = useState<HomeStageLook>(DEFAULT_LOOK)
  const [laggedAt, setLaggedAt] = useState<HomeStageLook['quality'] | null>(null)
  const [animations, setAnimations] = useState<CanaryAnimation[]>([])
  const [canaryState, setCanaryState] = useState<CanaryState | null>(null)
  const [backdrop, setBackdrop] = useState<Backdrop>('aurora')
  const [davidSpin, setDavidSpin] = useState(true)
  const updateLook = useCallback(
    (patch: Partial<HomeStageLook>) => setLook((current) => ({ ...current, ...patch })),
    []
  )
  // A one-shot (hop, takeoff, land) hands the chosen move over to the state it ends in.
  const onCanaryState = useCallback((state: CanaryState | null) => {
    setCanaryState(state)
    if (!state) return
    setLook((current) => {
      const animation = settleMove(current.animation, state)
      return animation === current.animation ? current : { ...current, animation }
    })
  }, [])
  // The canvas reaches up behind the intro so the model is never cut at the stage's top edge.
  const [bleedTop, setBleedTop] = useState(0)

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!media) return
    const update = () => setReducedMotion(media.matches)
    media.addEventListener?.('change', update)
    return () => media.removeEventListener?.('change', update)
  }, [])

  useLayoutEffect(() => {
    const area = modelAreaRef.current
    if (!area) return
    const measure = () => setBleedTop(area.offsetTop)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(area)
    if (area.parentElement) observer.observe(area.parentElement)
    return () => observer.disconnect()
  }, [])

  const nodes = useMemo(() => (memberEntries.data ?? []).map(({ accountId }) => ({
    hash: accountId,
    name: 'Unknown',
    level: 'cyborg'
  })), [memberEntries.data])

  // Keyboard order for David tattoos: head to toe, highest confidence first within a region.
  const placements = useMemo(() => {
    if (!anatomy.data) return []
    const order = Object.keys(anatomy.data.regions)
    return [...anatomy.data.placements].sort(
      (a, b) => order.indexOf(a.region) - order.indexOf(b.region) || b.p - a.p
    )
  }, [anatomy.data])

  const isDavid = mode === 'david'
  const isDavidSettled = phase === 'david'
  const previewId = selectedId ?? hoveredId
  const memberPreview = !isDavid
    ? memberEntries.data?.find(({ accountId }) => accountId === previewId)
    : undefined
  const anatomyPreview = isDavid
    ? placements.find(({ address }) => address === previewId)
    : undefined
  const davidFocus = isDavid
    ? placements.find(({ address }) => address === davidFocusId) ?? null
    : null
  const heat = useMemo(
    () => (anatomyPreview && anatomy.data ? heatSources(anatomyPreview, anatomy.data.regions) : []),
    [anatomyPreview, anatomy.data]
  )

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

  const placeCard = useCallback(() => {
    const rect = modelAreaRef.current?.getBoundingClientRect()
    if (rect) setCardSide(pointerX.current < rect.left + rect.width / 2 ? 'right' : 'left')
  }, [])

  const hoverItem = useCallback((id: string | null) => {
    if (id === null) {
      hideHover()
      return
    }
    cancelHide()
    if (!selectedId) placeCard()
    setHoveredId(id)
  }, [cancelHide, hideHover, placeCard, selectedId])

  const clearPreview = useCallback(() => {
    cancelHide()
    restoreFocus()
    setSelectedId(null)
    setHoveredId(null)
    setDavidFocusId(null)
  }, [cancelHide, restoreFocus])

  useEffect(() => {
    if (isDavid) return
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
  }, [isDavid, memberEntries.data, selectedId, hoveredId, cancelHide, restoreFocus])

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

  const selectItem = useCallback((id: string | null) => {
    if (id === null) {
      clearPreview()
      return
    }
    cancelHide()
    placeCard()
    focusOnSelection.current = true
    setDavidFocusId(null)
    if (id === selectedId) {
      cardRef.current?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
      focusOnSelection.current = false
    }
    setSelectedId(id)
  }, [cancelHide, clearPreview, placeCard, selectedId])

  // Any mode can be picked. Changing mode only changes `mode`; the look (lighting, intensity,
  // animation) is stage-owned state and is never reset here. Leaving David plays its own return flight.
  const selectMode = useCallback((next: VisualizationMode) => {
    if (next === mode) return
    clearPreview()
    if (next === 'david') setDavidInteracted(reducedMotion)
    setMode(next)
  }, [clearPreview, mode, reducedMotion])

  const onDavidInteract = useCallback(() => setDavidInteracted(true), [])

  const nextMode = nextModeOf(mode)
  const isTransitioning = phase !== mode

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

          if (isDavid) {
            if (!placements.length) return
            cancelHide()
            focusOnSelection.current = false
            setCardSide('right')
            const current = placements.findIndex(({ address }) => address === selectedId)
            const next = current === -1 ? (direction === 1 ? 0 : placements.length - 1)
              : (current + direction + placements.length) % placements.length
            setDavidInteracted(true)
            setSelectedId(placements[next].address)
            setDavidFocusId(placements[next].address)
            return
          }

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
          {selectedId && (
            isDavid && anatomyPreview && anatomy.data
              ? `Selected tattoo of ${selectedId}: ${anatomy.data.regions[anatomyPreview.region].label}`
              : `Selected member: ${selectedId}`
          )}
        </p>

        <BackdropLayer $kind={backdrop} data-testid="stage-backdrop" data-backdrop={backdrop} />
        <ModelErrorBoundary>
          <StageLayer style={{ top: -bleedTop }}>
            <HomeStage
              mode={mode}
              reducedMotion={reducedMotion}
              bleedTop={bleedTop}
              nodes={nodes}
              selectedNodeId={!isDavid ? selectedId : null}
              onNodeHover={hoverItem}
              onNodeSelect={selectItem}
              placements={placements}
              heat={heat}
              davidFocus={davidFocus}
              davidAutoRotate={davidSpin && !davidInteracted && !previewId}
              davidHoveredId={isDavid ? hoveredId : null}
              davidSelectedId={isDavid ? selectedId : null}
              onDavidHover={hoverItem}
              onDavidSelect={selectItem}
              onDavidInteract={onDavidInteract}
              onPhaseChange={setPhase}
              look={look}
              onAnimationsChange={setAnimations}
              onAnimationStateChange={onCanaryState}
              onSlow={setLaggedAt}
              ariaLabel={
                isDavid
                  ? 'Michelangelo\'s David marked with Proof-of-Ink placements and the Kusama canary'
                  : 'Interactive Kappa Sigma Mu canary'
              }
            />
          </StageLayer>
        </ModelErrorBoundary>

        <ViewSwitcher
          role="group"
          aria-label="Visualization"
          onPointerDown={(event) => event.stopPropagation()}
          onPointerUp={(event) => event.stopPropagation()}
        >
          <RotateButton
            type="button"
            data-testid="rotate-visualization-button"
            data-mode={mode}
            data-transitioning={isTransitioning}
            aria-label={`Rotate visualization: ${MODE_LABELS[mode]} to ${MODE_LABELS[nextMode]}`}
            onClick={() => selectMode(nextMode)}
          >
            <RotateIcon $spinning={isTransitioning} aria-hidden="true">
              <FaRotate />
            </RotateIcon>
          </RotateButton>
          {MODES.map((item) => (
            <ModeStep
              key={item}
              type="button"
              $active={item === mode}
              aria-pressed={item === mode}
              aria-label={`Show ${MODE_LABELS[item]}`}
              onClick={() => selectMode(item)}
            >
              {MODE_LABELS[item]}
            </ModeStep>
          ))}
          <ViewStudio
            mode={mode}
            look={look}
            onLookChange={updateLook}
            animations={animations}
            canaryState={canaryState}
            backdrop={backdrop}
            onBackdropChange={setBackdrop}
            davidSpin={davidSpin && !davidInteracted}
            onDavidSpinChange={(spin) => {
              setDavidSpin(spin)
              if (spin) setDavidInteracted(false)
            }}
            reducedMotion={reducedMotion}
            laggedAt={laggedAt}
          />
        </ViewSwitcher>

        {isDavidSettled && <DavidLegend />}

        {memberPreview && (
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
              accountId={memberPreview.accountId}
              strikes={memberPreview.member.strikes}
              onClose={clearPreview}
              onViewProfile={() => {
                setDetailsId(memberPreview.accountId)
                clearPreview()
              }}
            />
          </CardPosition>
        )}

        {anatomyPreview && anatomy.data && (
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
            <AnatomyCard
              placement={anatomyPreview}
              regions={anatomy.data.regions}
              onClose={clearPreview}
              onViewProfile={() => {
                setDetailsId(anatomyPreview.address)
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

// Legend of the David view: a `?` button whose popover stays open while the pointer crosses into it,
// so its links can be clicked. It lives in the anchor's DOM, right after the button, so Tab reaches them.
function DavidLegend() {
  const [open, setOpen] = useState(false)
  const anchorRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const openedAt = useRef(0)
  const refocusing = useRef(false)
  const popoverId = useId()

  const show = useCallback(() => {
    clearTimeout(closeTimer.current)
    setOpen((value) => {
      if (!value) openedAt.current = Date.now()
      return true
    })
  }, [])
  const hideSoon = useCallback(() => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpen(false), 250)
  }, [])

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      // Returning focus to the button must not reopen what Escape just closed.
      refocusing.current = true
      buttonRef.current?.focus()
      refocusing.current = false
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!anchorRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <LegendAnchor
      ref={anchorRef}
      // Touch drives it by tap; its emulated mouse events would close it right after opening.
      onPointerEnter={(event) => { if (event.pointerType !== 'touch') show() }}
      onPointerLeave={(event) => { if (event.pointerType !== 'touch') hideSoon() }}
      onFocus={() => { if (!refocusing.current) show() }}
      // Only a focus move elsewhere closes it: Safari taps on a link blur the button with no
      // related target, and taps outside are handled by the pointerdown listener.
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null
        if (next && !event.currentTarget.contains(next)) setOpen(false)
      }}
    >
      <LegendButton
        ref={buttonRef}
        type="button"
        aria-label="About this view"
        aria-expanded={open}
        aria-controls={open ? popoverId : undefined}
        data-testid="david-legend-toggle"
        // A tap focuses the button first; the click of that same tap must not close it again.
        onClick={() => setOpen((value) => !value || Date.now() - openedAt.current < 400)}
      >
        <FaQuestion aria-hidden="true" />
      </LegendButton>
      <Overlay target={buttonRef} container={anchorRef} show={open} placement="top-start">
        <LegendPopover id={popoverId} aria-label="About this view">
          <Popover.Body>
            <span>Placement confidence</span>
            <ScaleRow>
              <span>low</span><Scale aria-hidden="true"><i /><i /><i /><i /></Scale><span>high</span>
            </ScaleRow>
            <span>
              Model: <a href={MODEL_SOURCE} target="_blank" rel="noopener noreferrer">David, Scan the World</a>
              {' '}(<a href={MODEL_LICENSE} target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>)
            </span>
          </Popover.Body>
        </LegendPopover>
      </Overlay>
    </LegendAnchor>
  )
}

const ModelArea = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;

  &:focus, h2[tabindex='-1']:focus {
    outline: none;
  }

  canvas {
    touch-action: none;
  }
`

const FallbackCanary = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  padding: 16px 24px 24px;
  object-fit: contain;
`

// Art-directed backdrops behind the transparent canvas, chosen in the view settings.
const BACKDROPS: Record<Backdrop, string> = {
  void: 'none',
  aurora: `radial-gradient(52% 54% at 17% 24%, transparent 48%, rgba(1, 255, 255, 0.13) 67%, transparent 92%),
    radial-gradient(57% 57% at 84% 80%, transparent 44%, rgba(255, 38, 155, 0.16) 65%, transparent 93%),
    radial-gradient(42% 48% at 26% 61%, rgba(1, 255, 255, 0.32), transparent 88%),
    radial-gradient(43% 42% at 73% 39%, rgba(230, 0, 122, 0.42), transparent 92%),
    radial-gradient(60% 50% at 53% 54%, rgba(89, 58, 197, 0.26), transparent 94%)`,
  eclipse: `radial-gradient(circle at 50% 52%, #000 0 17%, rgba(1, 255, 255, 0.28) 18.5%,
    rgba(230, 0, 122, 0.14) 25%, transparent 46%)`,
  dusk: 'linear-gradient(180deg, transparent 0%, rgba(230, 0, 122, 0.1) 55%, rgba(1, 255, 255, 0.12) 100%)'
}

const BackdropLayer = styled.div<{ $kind: Backdrop }>`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: ${({ $kind }) => BACKDROPS[$kind]};
  mask-image: ${({ $kind }) => $kind === 'aurora'
    ? 'radial-gradient(ellipse 70% 50%, black 56%, transparent 100%)'
    : 'none'};
`

const StageLayer = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`

const ViewSwitcher = styled.div`
  position: absolute;
  z-index: 3;
  right: 20px;
  bottom: 20px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 4px;
  background: rgba(5, 5, 5, 0.82);
  backdrop-filter: blur(8px);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition: border-color 160ms ease, box-shadow 160ms ease;

  ${ModelArea}:focus-visible &, &:hover, &:focus-within {
    border-color: ${(props) => props.theme.colors.secondary};
    box-shadow: 0 0 20px rgba(1, 255, 255, 0.22);
  }

  button {
    padding: 5px 6px;
    border: 0;
    background: none;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    cursor: pointer;

    &:focus-visible {
      outline: 1px solid ${(props) => props.theme.colors.secondary};
      outline-offset: 1px;
    }
  }

  @media (max-width: 768px) {
    top: 8px;
    right: 12px;
    bottom: auto;
    backdrop-filter: none;
    padding: 3px 4px;
    font-size: 11px;
  }
`

const RotateButton = styled.button`
  display: inline-flex;

  &:active {
    transform: scale(0.94);
  }
`

const RotateIcon = styled.span<{ $spinning: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.theme.colors.secondary};
  font-size: 13px;
  transition: transform 360ms cubic-bezier(0.16, 1, 0.3, 1);
  transform: ${({ $spinning }) => ($spinning ? 'rotate(180deg)' : 'rotate(0deg)')};
`

const ModeStep = styled.button<{ $active: boolean }>`
  position: relative;
  color: ${({ $active, theme }) => ($active ? theme.colors.white : 'rgba(255, 255, 255, 0.42)')};
  transition: color 160ms ease;

  &:hover {
    color: ${(props) => props.theme.colors.white};
  }

  &::after {
    content: '';
    position: absolute;
    left: 6px;
    right: 6px;
    bottom: 1px;
    height: 2px;
    background: ${(props) => props.theme.colors.primary};
    opacity: ${({ $active }) => ($active ? 1 : 0)};
    transition: opacity 160ms ease;
  }
`

const LegendAnchor = styled.div`
  position: absolute;
  z-index: 2;
  left: 16px;
  bottom: 16px;

  @media (max-width: 768px) {
    left: 12px;
    bottom: 12px;
  }
`

const LegendButton = styled.button`
  display: inline-flex;
  width: 26px;
  height: 26px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 50%;
  background: rgba(5, 5, 5, 0.82);
  backdrop-filter: blur(8px);
  color: rgba(255, 255, 255, 0.62);
  font-size: 11px;
  cursor: pointer;
  transition: border-color 160ms ease, color 160ms ease, box-shadow 160ms ease;

  &:hover, &[aria-expanded='true'] {
    border-color: ${(props) => props.theme.colors.secondary};
    color: ${(props) => props.theme.colors.secondary};
    box-shadow: 0 0 20px rgba(1, 255, 255, 0.22);
  }

  &:focus-visible {
    outline: 1px solid ${(props) => props.theme.colors.secondary};
    outline-offset: 1px;
  }
`

const LegendPopover = styled(Popover)`
  --bs-popover-bg: rgba(5, 5, 5, 0.92);
  --bs-popover-border-color: rgba(255, 255, 255, 0.24);
  --bs-popover-border-radius: 4px;
  --bs-popover-inner-border-radius: 4px;
  --bs-popover-max-width: 260px;
  backdrop-filter: blur(8px);

  /* Bridges the gap down to the button, so the pointer never leaves the anchor on its way up. */
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    height: 14px;
  }

  .popover-arrow {
    display: none;
  }

  .popover-body {
    display: flex;
    width: 220px;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px;
    font-size: 12px;
    color: ${(props) => props.theme.colors.grey};

    @media (max-width: 768px) {
      width: auto;
      font-size: 10px;
    }
  }

  a {
    color: inherit;
    text-decoration: underline;

    &:focus-visible {
      outline: 1px solid ${(props) => props.theme.colors.secondary};
      outline-offset: 1px;
    }
  }
`

const ScaleRow = styled.span`
  display: flex;
  min-width: 120px;
  align-items: center;
  gap: 6px;
`

const Scale = styled.span`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  padding: 3px 8px;
  border-radius: 999px;
  background: #202529;

  i {
    display: block;
    flex: none;
    border-radius: 50%;
    background: ${HIGH_CONFIDENCE};
  }

  i:nth-child(1) { width: 6px; height: 6px; }
  i:nth-child(2) { width: 8px; height: 8px; }
  i:nth-child(3) { width: 10px; height: 10px; }
  i:nth-child(4) { width: 12px; height: 12px; }
`

const CardPosition = styled.div<{ $side: 'left' | 'right' }>`
  position: absolute;
  z-index: 4;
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
