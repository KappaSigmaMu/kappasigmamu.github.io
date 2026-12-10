import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, Button, Container, Spinner } from 'react-bootstrap'
import {
  FaExpand,
  FaMagnifyingGlass,
  FaPause,
  FaPlay,
  FaRotateLeft,
  FaXmark
} from 'react-icons/fa6'
import styled from 'styled-components'
import { BlockInspector } from './BlockInspector'
import { ChainCanvas, type CameraTarget } from './ChainCanvas'
import { computeChainLayout } from './layout'
import {
  formatJoined,
  loadPoiChain,
  type ChainViewMode,
  type PoiChainNode,
  type StateFilter
} from './types'
import { useChainQuery } from '@/chain/hooks'
import { AccountDetailsOffcanvas } from '@/components/AccountDetailsOffcanvas'

const VIEW_MODES: Array<{ id: ChainViewMode; label: string }> = [
  { id: 'spine', label: 'Spine' },
  { id: 'river', label: 'Chain River' },
  { id: 'archipelago', label: 'Archipelago' }
]

const STATE_LEGEND: Array<{ id: StateFilter; label: string; color: string; dashed?: boolean }> = [
  { id: 'head', label: 'Head', color: '#E6007A' },
  { id: 'active', label: 'Active', color: '#E2E8F0' },
  { id: 'suspended', label: 'Suspended', color: '#F59E0B', dashed: true },
  { id: 'former', label: 'Former', color: '#64748B' }
]

export function BlockchainPage() {
  const chain = useChainQuery(loadPoiChain, [])
  const [viewMode, setViewMode] = useState<ChainViewMode>('spine')
  const [stateFilter, setStateFilter] = useState<StateFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [detailsId, setDetailsId] = useState<string | null>(null)
  const [cameraTarget, setCameraTarget] = useState<CameraTarget | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [replayIndex, setReplayIndex] = useState<number | null>(null)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  )
  const cameraNonce = useRef(0)

  useEffect(() => {
    window.scrollTo(0, 0)
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!media) return
    const update = () => setReducedMotion(media.matches)
    media.addEventListener?.('change', update)
    return () => media.removeEventListener?.('change', update)
  }, [])

  const nodes = useMemo(() => chain.data?.nodes ?? [], [chain.data])
  const spine = useMemo(() => chain.data?.spine ?? [], [chain.data])
  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes])

  const layout = useMemo(
    () => computeChainLayout(nodes, spine, viewMode),
    [nodes, spine, viewMode]
  )

  const timelineDates = useMemo(
    () => Array.from(new Set(nodes.map((n) => n.date))).sort(),
    [nodes]
  )

  const visibleCutoffDate = useMemo(() => {
    if (replayIndex === null || !timelineDates.length) return null
    if (replayIndex >= timelineDates.length - 1) return null
    return timelineDates[Math.max(0, replayIndex)]
  }, [replayIndex, timelineDates])

  useEffect(() => {
    if (!isPlaying || !timelineDates.length) return
    const timer = window.setInterval(() => {
      setReplayIndex((prev) => {
        const next = (prev ?? 0) + 1
        if (next >= timelineDates.length - 1) {
          setIsPlaying(false)
          return null
        }
        return next
      })
    }, 110)
    return () => clearInterval(timer)
  }, [isPlaying, timelineDates])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedId(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const focusNode = useCallback(
    (id: string, zoom = 1.35) => {
      const target = layout.targets.get(id)
      if (!target) return
      cameraNonce.current += 1
      setCameraTarget({ x: target.x, y: target.y, zoom, nonce: cameraNonce.current })
    },
    [layout.targets]
  )

  const fitView = useCallback(() => {
    const { minX, maxX, minY, maxY } = layout.bounds
    const bw = Math.max(400, maxX - minX)
    const bh = Math.max(300, maxY - minY)
    const vw = Math.max(320, window.innerWidth - 96)
    const vh = Math.max(300, window.innerHeight - 160)
    const zoom = Math.max(0.18, Math.min(0.95, Math.min(vw / bw, vh / bh)))
    cameraNonce.current += 1
    setCameraTarget({
      x: (minX + maxX) / 2,
      y: (minY + maxY) / 2,
      zoom,
      nonce: cameraNonce.current
    })
  }, [layout.bounds])

  const handleWalkToNode = useCallback(
    (id: string) => {
      setSelectedId(id)
      focusNode(id, 1.35)
    },
    [focusNode]
  )

  const toggleReplay = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false)
      return
    }
    setSelectedId(null)
    if (replayIndex === null || replayIndex >= timelineDates.length - 1) {
      setReplayIndex(0)
    }
    setIsPlaying(true)
  }, [isPlaying, replayIndex, timelineDates.length])

  const selectedNode: PoiChainNode | null = selectedId ? nodeMap.get(selectedId) ?? null : null
  const parentId = selectedNode ? layout.parentMap.get(selectedNode.id) ?? null : null
  const detailsNode = detailsId ? nodeMap.get(detailsId) ?? null : null
  const parentNode = parentId ? nodeMap.get(parentId) ?? null : null
  const childNodes = useMemo(
    () =>
      selectedNode
        ? (layout.childrenMap.get(selectedNode.id) ?? [])
            .map((id) => nodeMap.get(id))
            .filter((n): n is PoiChainNode => Boolean(n))
        : [],
    [selectedNode, layout.childrenMap, nodeMap]
  )

  return (
    <Page>
      {chain.error && (
        <Notice>
          <Alert variant="warning">
            <p className="mb-2">Could not load the Proof-of-Ink chain.</p>
            <Button variant="outline-light" size="sm" onClick={chain.refetch}>
              Retry
            </Button>
          </Alert>
        </Notice>
      )}

      {!chain.data && !chain.error && (
        <Notice>
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Loading Proof-of-Ink chain</span>
          </Spinner>
        </Notice>
      )}

      {chain.data && (
        <>
          <ChainCanvas
            nodes={nodes}
            layout={layout}
            gateway={chain.data.gateway}
            viewMode={viewMode}
            stateFilter={stateFilter}
            searchQuery={searchQuery}
            selectedId={selectedId}
            hoveredId={hoveredId}
            visibleCutoffDate={visibleCutoffDate}
            cameraTarget={cameraTarget}
            reducedMotion={reducedMotion}
            onHover={setHoveredId}
            onSelect={setSelectedId}
          />

          <TopBar>
            <TitleGroup>
              <Title>Proof-of-Ink Chain</Title>
              <Count>{chain.data.stats.total} proofs</Count>
            </TitleGroup>

            <ModeTabs role="tablist" aria-label="Chain layout">
              {VIEW_MODES.map((m) => (
                <ModeBtn
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={viewMode === m.id}
                  $active={viewMode === m.id}
                  onClick={() => setViewMode(m.id)}
                >
                  {m.label}
                </ModeBtn>
              ))}
            </ModeTabs>

            <RightControls>
              <SearchWrap>
                <FaMagnifyingGlass size={11} />
                <SearchInput
                  type="text"
                  value={searchQuery}
                  placeholder="Index or address…"
                  aria-label="Search by index or address"
                  onChange={(e) => {
                    const val = e.target.value
                    setSearchQuery(val)
                    if (val.trim().length >= 3) {
                      const q = val.trim().toLowerCase()
                      const hit = nodes.find(
                        (n) =>
                          n.index?.toLowerCase() === q ||
                          n.name?.toLowerCase() === q ||
                          n.id.toLowerCase().startsWith(q)
                      )
                      if (hit) focusNode(hit.id, 1.4)
                    }
                  }}
                />
                {searchQuery && (
                  <ClearBtn type="button" onClick={() => setSearchQuery('')} aria-label="Clear search">
                    <FaXmark size={11} />
                  </ClearBtn>
                )}
              </SearchWrap>

              <FitBtn type="button" onClick={fitView} title="Fit view" aria-label="Fit view">
                <FaExpand size={11} />
              </FitBtn>
            </RightControls>
          </TopBar>

          {selectedNode && (
            <BlockInspector
              node={selectedNode}
              parentNode={parentNode}
              childNodes={childNodes}
              gateway={chain.data.gateway}
              onClose={() => setSelectedId(null)}
              onSelectNode={handleWalkToNode}
              onOpenProfile={(id) => setDetailsId(id)}
            />
          )}

          <BottomBar>
            <Legend aria-label="Filter by member state">
              {STATE_LEGEND.map((item) => {
                const active = stateFilter === item.id
                return (
                  <LegendBtn
                    key={item.id}
                    type="button"
                    $active={active}
                    $dimmed={stateFilter !== 'all' && !active}
                    onClick={() => setStateFilter((prev) => (prev === item.id ? 'all' : item.id))}
                  >
                    <RingDot $color={item.color} $dashed={item.dashed} />
                    <span>{item.label}</span>
                  </LegendBtn>
                )
              })}
            </Legend>

            <TimelineGroup>
              <PlayBtn
                type="button"
                onClick={toggleReplay}
                aria-label={isPlaying ? 'Pause timeline' : 'Play timeline'}
              >
                {isPlaying ? <FaPause size={10} /> : <FaPlay size={10} />}
              </PlayBtn>

              <Scrubber
                type="range"
                min={0}
                max={Math.max(0, timelineDates.length - 1)}
                value={replayIndex ?? Math.max(0, timelineDates.length - 1)}
                aria-label="Timeline scrubber"
                onChange={(e) => {
                  setIsPlaying(false)
                  const idx = Number(e.target.value)
                  setReplayIndex(idx >= timelineDates.length - 1 ? null : idx)
                }}
              />

              <DateReadout>{visibleCutoffDate ?? '2020 — 2026'}</DateReadout>

              {replayIndex !== null && (
                <ResetBtn
                  type="button"
                  onClick={() => {
                    setIsPlaying(false)
                    setReplayIndex(null)
                  }}
                  aria-label="Reset timeline"
                >
                  <FaRotateLeft size={10} />
                </ResetBtn>
              )}
            </TimelineGroup>
          </BottomBar>
        </>
      )}

      {detailsId && (
        <AccountDetailsOffcanvas
          accountId={detailsId}
          show
          onClose={() => setDetailsId(null)}
          placement="start"
        >
          {detailsNode && (
            <Container as="section" className="mb-4" aria-label="Society membership">
              <h4>Society membership</h4>
              <p>Joined {formatJoined(detailsNode)}</p>
            </Container>
          )}
        </AccountDetailsOffcanvas>
      )}
    </Page>
  )
}

const Page = styled.main`
  position: relative;
  height: calc(100vh - 64px);
  height: calc(100dvh - 64px);
  width: 100%;
  overflow: hidden;
  background: #08090c;

  @media (max-width: 991.98px) {
    height: calc(100vh - 56px);
    height: calc(100dvh - 56px);
  }
`

const Notice = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
`

const TopBar = styled.header`
  position: absolute;
  z-index: 5;
  top: 14px;
  left: 16px;
  right: 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  pointer-events: none;
`

const TitleGroup = styled.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  padding: 7px 12px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(10, 12, 18, 0.78);
  backdrop-filter: blur(10px);
`

const Title = styled.h1`
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #ffffff;
`

const Count = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
`

const ModeTabs = styled.div`
  pointer-events: auto;
  display: inline-flex;
  padding: 3px;
  gap: 2px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(10, 12, 18, 0.82);
  backdrop-filter: blur(10px);
`

const ModeBtn = styled.button<{ $active: boolean }>`
  padding: 5px 12px;
  border: 0;
  border-radius: 4px;
  background: ${({ $active, theme }) => ($active ? theme.colors.primary : 'transparent')};
  color: ${({ $active }) => ($active ? '#FFFFFF' : 'rgba(255, 255, 255, 0.62)')};
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    color: #ffffff;
  }
`

const RightControls = styled.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
`

const SearchWrap = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(10, 12, 18, 0.82);
  color: rgba(255, 255, 255, 0.45);
`

const SearchInput = styled.input`
  width: 132px;
  border: 0;
  background: transparent;
  color: #ffffff;
  font-size: 11.5px;
  outline: none;

  &::placeholder {
    color: rgba(255, 255, 255, 0.36);
  }
`

const ClearBtn = styled.button`
  border: 0;
  padding: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
`

const FitBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.11);
  background: rgba(10, 12, 18, 0.82);
  color: rgba(255, 255, 255, 0.72);
  cursor: pointer;

  &:hover {
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.3);
  }
`

const BottomBar = styled.div`
  position: absolute;
  z-index: 5;
  left: 16px;
  right: 16px;
  bottom: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  pointer-events: none;
`

const Legend = styled.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 8px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(10, 12, 18, 0.78);
  backdrop-filter: blur(10px);
`

const LegendBtn = styled.button<{ $active: boolean; $dimmed: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 7px;
  border-radius: 4px;
  border: 0;
  background: ${({ $active }) => ($active ? 'rgba(255, 255, 255, 0.12)' : 'transparent')};
  color: rgba(255, 255, 255, 0.78);
  opacity: ${({ $dimmed }) => ($dimmed ? 0.42 : 1)};
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 140ms ease, background 140ms ease;

  &:hover {
    opacity: 1;
  }
`

const RingDot = styled.span<{ $color: string; $dashed?: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1.5px ${({ $dashed }) => ($dashed ? 'dashed' : 'solid')} ${({ $color }) => $color};
`

const TimelineGroup = styled.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(10, 12, 18, 0.82);
  backdrop-filter: blur(10px);
`

const PlayBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 1px solid rgba(230, 0, 122, 0.7);
  background: rgba(230, 0, 122, 0.16);
  color: #ffffff;
  cursor: pointer;

  &:hover {
    background: ${(props) => props.theme.colors.primary};
  }
`

const Scrubber = styled.input`
  width: 180px;
  accent-color: ${(props) => props.theme.colors.primary};
  cursor: pointer;

  @media (max-width: 768px) {
    width: 120px;
  }
`

const DateReadout = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  min-width: 78px;
  text-align: right;
`

const ResetBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
`
