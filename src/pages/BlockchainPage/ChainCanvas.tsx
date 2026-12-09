import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import type { ComputedLayout, EdgeRecord } from './layout'
import { focusCrop, loadPhotoFocus, photoFocusFor, type PhotoFocusMap } from './photoFocus'
import {
  matchesStateFilter,
  nodeImageUrl,
  STATE_META,
  type ChainViewMode,
  type PoiChainNode,
  type StateFilter
} from './types'

export type CameraTarget = {
  x: number
  y: number
  zoom: number
  nonce: number
}

export type ChainCanvasProps = {
  nodes: PoiChainNode[]
  layout: ComputedLayout
  gateway: string
  viewMode: ChainViewMode
  stateFilter: StateFilter
  searchQuery: string
  selectedId: string | null
  hoveredId: string | null
  visibleCutoffDate: string | null
  cameraTarget: CameraTarget | null
  reducedMotion: boolean
  onHover: (id: string | null) => void
  onSelect: (id: string | null) => void
}

type SimNode = {
  x: number
  y: number
  vx: number
  vy: number
  reveal: number
  wasVisible: boolean
}

type Ripple = {
  x: number
  y: number
  bornAt: number
}

type CachedThumb = {
  img: HTMLImageElement
  loaded: boolean
  failed: boolean
}

const BASE_R = 13

function nodeColor(node: PoiChainNode): string {
  if (node.isFounder || node.isCurrentHead) return '#E6007A'
  if (node.state === 'suspended') return '#F59E0B'
  if (node.state === 'former') return '#64748B'
  if (node.isSpine && node.wasHead) return '#FF4DA6'
  return '#E2E8F0'
}

export function ChainCanvas({
  nodes,
  layout,
  gateway,
  viewMode,
  stateFilter,
  searchQuery,
  selectedId,
  hoveredId,
  visibleCutoffDate,
  cameraTarget,
  reducedMotion,
  onHover,
  onSelect
}: ChainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const simRef = useRef<Map<string, SimNode>>(new Map())
  const ripplesRef = useRef<Ripple[]>([])
  const thumbsRef = useRef<Map<string, CachedThumb>>(new Map())
  const cameraRef = useRef({
    x: 0,
    y: 0,
    zoom: 0.72,
    tx: 0,
    ty: 0,
    tz: 0.72,
    initialized: false
  })
  const dragRef = useRef<{
    kind: 'none' | 'pan' | 'node'
    nodeId: string | null
    startX: number
    startY: number
    lastX: number
    lastY: number
    moved: boolean
  }>({
    kind: 'none',
    nodeId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    moved: false
  })

  const stateRef = useRef({
    nodes,
    layout,
    gateway,
    viewMode,
    stateFilter,
    searchQuery,
    selectedId,
    hoveredId,
    visibleCutoffDate,
    reducedMotion,
    onHover,
    onSelect
  })
  stateRef.current = {
    nodes,
    layout,
    gateway,
    viewMode,
    stateFilter,
    searchQuery,
    selectedId,
    hoveredId,
    visibleCutoffDate,
    reducedMotion,
    onHover,
    onSelect
  }

  const photoFocusRef = useRef<PhotoFocusMap | null>(null)
  useEffect(() => {
    let alive = true
    loadPhotoFocus()
      .then((map) => {
        if (alive) photoFocusRef.current = map
      })
      .catch(() => undefined)
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    const sim = simRef.current
    for (const node of nodes) {
      const target = layout.targets.get(node.id) ?? { x: 0, y: 0 }
      if (!sim.has(node.id)) {
        sim.set(node.id, {
          x: target.x,
          y: target.y,
          vx: 0,
          vy: 0,
          reveal: 1,
          wasVisible: true
        })
      }
    }
  }, [nodes, layout])

  // Frame cleanly on view switches (for wide Spine/River, zoom comfortably onto the timeline!)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const { minX, maxX, minY, maxY } = layout.bounds
    const bw = Math.max(400, maxX - minX)
    const bh = Math.max(300, maxY - minY)
    const padX = 96
    const padY = 140
    const fitAll = Math.min((rect.width - padX) / bw, (rect.height - padY) / bh)
    const fitZoom =
      viewMode === 'archipelago'
        ? Math.max(0.28, Math.min(0.95, fitAll))
        : Math.max(0.18, Math.min(0.95, fitAll))
    const cx = (minX + maxX) / 2
    const cy = (minY + maxY) / 2
    const cam = cameraRef.current
    cam.tx = cx
    cam.ty = cy
    cam.tz = fitZoom
    if (!cam.initialized) {
      cam.x = cx
      cam.y = cy
      cam.zoom = fitZoom
      cam.initialized = true
    }
  }, [viewMode, layout.bounds])

  useEffect(() => {
    if (!cameraTarget) return
    const cam = cameraRef.current
    cam.tx = cameraTarget.x
    cam.ty = cameraTarget.y
    cam.tz = cameraTarget.zoom
    if (reducedMotion) {
      cam.x = cameraTarget.x
      cam.y = cameraTarget.y
      cam.zoom = cameraTarget.zoom
    }
  }, [cameraTarget, reducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let activeLoads = 0
    const MAX_LOADS = 6

    const requestThumb = (node: PoiChainNode, gw: string): CachedThumb | null => {
      if (!node.cid) return null
      const cached = thumbsRef.current.get(node.id)
      if (cached) return cached
      if (activeLoads >= MAX_LOADS) return null
      const url = nodeImageUrl(node, gw)
      if (!url) return null
      const img = new Image()
      img.crossOrigin = 'anonymous'
      const entry: CachedThumb = { img, loaded: false, failed: false }
      thumbsRef.current.set(node.id, entry)
      activeLoads++
      img.onload = () => {
        entry.loaded = true
        activeLoads = Math.max(0, activeLoads - 1)
      }
      img.onerror = () => {
        entry.failed = true
        activeLoads = Math.max(0, activeLoads - 1)
      }
      img.src = url
      return entry
    }

    const screenToWorld = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect()
      const sx = clientX - rect.left
      const sy = clientY - rect.top
      const cam = cameraRef.current
      return {
        x: (sx - rect.width / 2) / cam.zoom + cam.x,
        y: (sy - rect.height / 2) / cam.zoom + cam.y
      }
    }

    const hitTest = (wx: number, wy: number): string | null => {
      const { nodes: curNodes, visibleCutoffDate: cutoff } = stateRef.current
      const sim = simRef.current
      const hitPad = Math.max(BASE_R + 6, (BASE_R + 7) / Math.max(0.4, cameraRef.current.zoom))
      let bestId: string | null = null
      let bestDist = hitPad
      for (let i = curNodes.length - 1; i >= 0; i--) {
        const n = curNodes[i]
        if (cutoff && n.date > cutoff) continue
        const p = sim.get(n.id)
        if (!p) continue
        const d = Math.hypot(wx - p.x, wy - p.y)
        if (d < bestDist) {
          bestDist = d
          bestId = n.id
        }
      }
      return bestId
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      canvas.setPointerCapture(event.pointerId)
      const world = screenToWorld(event.clientX, event.clientY)
      const hit = hitTest(world.x, world.y)
      dragRef.current = {
        kind: hit ? 'node' : 'pan',
        nodeId: hit,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastY: event.clientY,
        moved: false
      }
      canvas.style.cursor = 'grabbing'
    }

    const onPointerMove = (event: PointerEvent) => {
      const drag = dragRef.current
      const cam = cameraRef.current
      if (drag.kind !== 'none') {
        const dx = event.clientX - drag.lastX
        const dy = event.clientY - drag.lastY
        if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 5) {
          drag.moved = true
        }
        drag.lastX = event.clientX
        drag.lastY = event.clientY

        if (drag.kind === 'pan') {
          cam.x -= dx / cam.zoom
          cam.y -= dy / cam.zoom
          cam.tx = cam.x
          cam.ty = cam.y
        } else if (drag.kind === 'node' && drag.nodeId) {
          const world = screenToWorld(event.clientX, event.clientY)
          const sn = simRef.current.get(drag.nodeId)
          if (sn) {
            const ix = (world.x - sn.x) * 0.42
            const iy = (world.y - sn.y) * 0.42
            sn.x = world.x
            sn.y = world.y
            sn.vx = ix
            sn.vy = iy

            const { layout: curLayout } = stateRef.current
            const pId = curLayout.parentMap.get(drag.nodeId)
            const kids = curLayout.childrenMap.get(drag.nodeId) ?? []
            const neighbors = pId ? [pId, ...kids] : kids
            for (const nid of neighbors) {
              const nb = simRef.current.get(nid)
              if (nb) {
                nb.vx += ix * 0.28
                nb.vy += iy * 0.28
              }
            }
          }
        }
        return
      }

      const world = screenToWorld(event.clientX, event.clientY)
      const hit = hitTest(world.x, world.y)
      if (hit !== stateRef.current.hoveredId) stateRef.current.onHover(hit)
      canvas.style.cursor = hit ? 'pointer' : 'grab'
    }

    const onPointerUp = (event: PointerEvent) => {
      const drag = dragRef.current
      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId)
      }
      if (!drag.moved) {
        if (drag.kind === 'node' && drag.nodeId) stateRef.current.onSelect(drag.nodeId)
        else if (drag.kind === 'pan') stateRef.current.onSelect(null)
      }
      dragRef.current.kind = 'none'
      dragRef.current.nodeId = null
      canvas.style.cursor = 'grab'
    }

    const onDoubleClick = (event: MouseEvent) => {
      const world = screenToWorld(event.clientX, event.clientY)
      const hit = hitTest(world.x, world.y)
      if (!hit) return
      const p = simRef.current.get(hit)
      if (p) {
        cameraRef.current.tx = p.x
        cameraRef.current.ty = p.y
        cameraRef.current.tz = Math.max(cameraRef.current.zoom, 1.45)
        stateRef.current.onSelect(hit)
      }
    }

    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      const rect = canvas.getBoundingClientRect()
      const sx = event.clientX - rect.left - rect.width / 2
      const sy = event.clientY - rect.top - rect.height / 2
      const cam = cameraRef.current

      // Smooth trackpad horizontal pan when shift held or horizontal scroll dominant on Spine/River
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.2 && !event.ctrlKey) {
        cam.x += event.deltaX / cam.zoom
        cam.tx = cam.x
        return
      }

      const factor = Math.exp(-event.deltaY * 0.0014)
      const nextZoom = Math.max(0.2, Math.min(3.5, cam.tz * factor))
      const wxBefore = sx / cam.zoom + cam.x
      const wyBefore = sy / cam.zoom + cam.y
      cam.tz = nextZoom
      cam.zoom += (nextZoom - cam.zoom) * 0.55
      cam.tx = wxBefore - sx / cam.zoom
      cam.ty = wyBefore - sy / cam.zoom
      cam.x = cam.tx
      cam.y = cam.ty
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerUp)
    canvas.addEventListener('dblclick', onDoubleClick)
    canvas.addEventListener('wheel', onWheel, { passive: false })

    const render = (now: number) => {
      rafId = requestAnimationFrame(render)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const w = Math.max(1, Math.round(rect.width))
      const h = Math.max(1, Math.round(rect.height))
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }

      const {
        nodes: curNodes,
        layout: curLayout,
        gateway: curGateway,
        viewMode: curView,
        stateFilter: curFilter,
        searchQuery: curQuery,
        selectedId: curSelected,
        hoveredId: curHovered,
        visibleCutoffDate: cutoff,
        reducedMotion: curReduced
      } = stateRef.current

      const cam = cameraRef.current
      const camLerp = curReduced ? 1 : 0.14
      cam.x += (cam.tx - cam.x) * camLerp
      cam.y += (cam.ty - cam.y) * camLerp
      cam.zoom += (cam.tz - cam.zoom) * camLerp

      const sim = simRef.current
      const drag = dragRef.current
      const query = curQuery.trim().toLowerCase()
      const hasFilter = curFilter !== 'all' || query.length > 0
      const activeFocus = curSelected ?? curHovered

      // Focus neighborhood: immediate parent + direct children
      const focusSet = new Set<string>()
      if (activeFocus) {
        focusSet.add(activeFocus)
        const pId = curLayout.parentMap.get(activeFocus)
        if (pId) focusSet.add(pId)
        for (const kid of curLayout.childrenMap.get(activeFocus) ?? []) focusSet.add(kid)
      }

      const visibleSet = new Set<string>()
      const matchSet = new Set<string>()

      for (const node of curNodes) {
        const isVis = !cutoff || node.date <= cutoff
        if (isVis) visibleSet.add(node.id)

        const sn = sim.get(node.id)
        const target = curLayout.targets.get(node.id)
        if (sn && target) {
          if (isVis && !sn.wasVisible) {
            sn.reveal = 0.1
            ripplesRef.current.push({ x: sn.x, y: sn.y, bornAt: now })
          }
          sn.wasVisible = isVis
          sn.reveal += (1 - sn.reveal) * (curReduced ? 1 : 0.18)

          if (drag.kind !== 'node' || drag.nodeId !== node.id) {
            if (curReduced) {
              sn.x = target.x
              sn.y = target.y
              sn.vx = 0
              sn.vy = 0
            } else {
              sn.vx = (sn.vx + (target.x - sn.x) * 0.11) * 0.78
              sn.vy = (sn.vy + (target.y - sn.y) * 0.11) * 0.78
              sn.x += sn.vx
              sn.y += sn.vy
            }
          }
        }

        if (isVis && hasFilter) {
          const stateOk = matchesStateFilter(node, curFilter)
          const queryOk =
            !query ||
            node.id.toLowerCase().includes(query) ||
            (node.index?.toLowerCase().includes(query) ?? false) ||
            (node.name?.toLowerCase().includes(query) ?? false)
          if (stateOk && queryOk) matchSet.add(node.id)
        }
      }

      ctx.save()
      ctx.scale(dpr, dpr)

      // Clean obsidian canvas
      ctx.fillStyle = '#08090c'
      ctx.fillRect(0, 0, w, h)

      ctx.save()
      ctx.translate(w / 2, h / 2)
      ctx.scale(cam.zoom, cam.zoom)
      ctx.translate(-cam.x, -cam.y)

      const viewMinX = cam.x - w / (2 * cam.zoom) - 90
      const viewMaxX = cam.x + w / (2 * cam.zoom) + 90
      const viewMinY = cam.y - h / (2 * cam.zoom) - 90
      const viewMaxY = cam.y + h / (2 * cam.zoom) + 90

      // Whisper-subtle architectural guides (year ticks & backbone axis)
      for (const g of curLayout.guides) {
        ctx.save()
        if (g.kind === 'backbone' && g.x2 !== undefined && g.y2 !== undefined) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)'
          ctx.lineWidth = 1.5 / Math.max(0.4, cam.zoom)
          ctx.beginPath()
          ctx.moveTo(g.x, g.y)
          ctx.lineTo(g.x2, g.y2)
          ctx.stroke()
        } else if (g.kind === 'year') {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)'
          ctx.lineWidth = 1 / Math.max(0.4, cam.zoom)
          ctx.setLineDash([4 / cam.zoom, 6 / cam.zoom])
          ctx.beginPath()
          ctx.moveTo(g.x, g.y)
          ctx.lineTo(g.x, g.y + (g.height ?? 600))
          ctx.stroke()
          ctx.setLineDash([])
          ctx.font = `600 ${Math.round(12 / Math.max(0.45, Math.min(1.1, cam.zoom)))}px ui-monospace, monospace`
          ctx.fillStyle = 'rgba(255, 255, 255, 0.28)'
          ctx.textAlign = 'left'
          ctx.fillText(g.label, g.x + 8 / cam.zoom, g.y + 14 / cam.zoom)
        } else if (g.kind === 'label') {
          ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace'
          ctx.fillStyle = 'rgba(255, 255, 255, 0.26)'
          ctx.textAlign = 'center'
          ctx.fillText(g.label, g.x, g.y)
        }
        ctx.restore()
      }

      // Draw edges
      for (const edge of curLayout.edges) {
        if (!visibleSet.has(edge.from) || !visibleSet.has(edge.to)) continue
        const p1 = sim.get(edge.from)
        const p2 = sim.get(edge.to)
        if (!p1 || !p2) continue

        const emphasized = activeFocus ? focusSet.has(edge.from) && focusSet.has(edge.to) : false
        let alpha = edge.isSpine ? 0.78 : edge.verified ? 0.56 : 0.26
        if (hasFilter && !matchSet.has(edge.from) && !matchSet.has(edge.to)) alpha *= 0.2
        if (activeFocus && !emphasized) alpha *= 0.25
        if (emphasized) alpha = 0.96

        drawEdge(ctx, edge, p1.x, p1.y, p2.x, p2.y, curView, alpha, emphasized)
      }

      // Subtle replay arrival ripples
      if (!curReduced && ripplesRef.current.length) {
        const next: Ripple[] = []
        for (const rp of ripplesRef.current) {
          const age = (now - rp.bornAt) / 600
          if (age >= 1) continue
          next.push(rp)
          ctx.save()
          ctx.strokeStyle = '#E6007A'
          ctx.globalAlpha = (1 - age) * 0.55
          ctx.lineWidth = 1.6
          ctx.beginPath()
          ctx.arc(rp.x, rp.y, BASE_R + age * 28, 0, Math.PI * 2)
          ctx.stroke()
          ctx.restore()
        }
        ripplesRef.current = next
      }

      // Draw nodes
      for (const node of curNodes) {
        if (!visibleSet.has(node.id)) continue
        const sn = sim.get(node.id)
        if (!sn) continue
        if (sn.x < viewMinX || sn.x > viewMaxX || sn.y < viewMinY || sn.y > viewMaxY) continue

        const isSelected = node.id === curSelected
        const isHovered = node.id === curHovered
        const inFocus = activeFocus ? focusSet.has(node.id) : true
        const isMatch = !hasFilter || matchSet.has(node.id)

        let alpha = 1
        if (hasFilter && !isMatch) alpha = 0.14
        if (activeFocus && !inFocus && !isSelected && !isHovered) alpha = Math.min(alpha, 0.25)

        const baseR =
          node.isFounder || node.isCurrentHead
            ? BASE_R + 4
            : node.isSpine
            ? BASE_R + 1.5
            : BASE_R - 1.5
        const r = baseR * sn.reveal * (isSelected ? 1.24 : isHovered ? 1.14 : 1)
        const color = nodeColor(node)

        ctx.save()
        ctx.globalAlpha = alpha

        // Soft halo on Founder, Current Head, or Selected
        if (node.isFounder || node.isCurrentHead || isSelected) {
          ctx.strokeStyle = isSelected ? '#FFFFFF' : '#E6007A'
          ctx.globalAlpha = alpha * 0.32
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.arc(sn.x, sn.y, r + 5.5, 0, Math.PI * 2)
          ctx.stroke()
          ctx.globalAlpha = alpha
        }

        // Fill medallion
        ctx.beginPath()
        ctx.arc(sn.x, sn.y, r, 0, Math.PI * 2)
        ctx.fillStyle = node.hasPhoto ? '#11141c' : '#08090c'
        ctx.fill()

        // Draw real PoI photo thumbnail when zoomed in or focused
        const wantThumb = Boolean(node.cid) && (cam.zoom >= 0.9 || isSelected || isHovered)
        const thumb = wantThumb ? requestThumb(node, curGateway) : thumbsRef.current.get(node.id)
        if (thumb && thumb.loaded && !thumb.failed) {
          ctx.save()
          ctx.beginPath()
          ctx.arc(sn.x, sn.y, r - 1, 0, Math.PI * 2)
          ctx.clip()
          if (node.state === 'former' && !isSelected && !isHovered) {
            ctx.filter = 'grayscale(0.75)'
          }
          const iw = thumb.img.naturalWidth || 1
          const ih = thumb.img.naturalHeight || 1
          const d = r * 2
          const { sx, sy, sw, sh } = focusCrop(iw, ih, d, d, photoFocusFor(photoFocusRef.current, node.id))
          ctx.drawImage(thumb.img, sx, sy, sw, sh, sn.x - r, sn.y - r, d, d)
          ctx.restore()
        } else if (node.isFounder || node.isCurrentHead) {
          ctx.fillStyle = '#E6007A'
          ctx.beginPath()
          ctx.arc(sn.x, sn.y, r * 0.34, 0, Math.PI * 2)
          ctx.fill()
        } else if (node.isSpine && node.hasPhoto) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.42)'
          ctx.beginPath()
          ctx.arc(sn.x, sn.y, 2.5, 0, Math.PI * 2)
          ctx.fill()
        }

        // Crisp stroke encoding real Society state
        ctx.strokeStyle = isSelected ? '#FFFFFF' : color
        ctx.lineWidth = isSelected ? 2.6 : node.isSpine ? 2 : 1.4
        if (!node.hasPhoto) {
          ctx.setLineDash([2.5, 2.5])
        } else if (node.state === 'suspended') {
          ctx.setLineDash([5, 3])
        }
        ctx.beginPath()
        ctx.arc(sn.x, sn.y, r, 0, Math.PI * 2)
        ctx.stroke()
        ctx.setLineDash([])

        // Minimal typography: show labels only on key landmarks or when zoomed in
        const showLabel =
          node.isFounder ||
          node.isCurrentHead ||
          isSelected ||
          isHovered ||
          (cam.zoom >= 0.85 && (node.isSpine || Boolean(node.index)))
        if (showLabel) {
          const text = node.isFounder
            ? 'Genesis'
            : node.isCurrentHead
            ? 'Head'
            : node.index ?? node.name ?? node.short
          ctx.font = `${node.isSpine || isSelected ? '600' : '400'} 10px ui-monospace, SFMono-Regular, Menlo, monospace`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'top'
          ctx.fillStyle = isSelected || isHovered ? '#FFFFFF' : 'rgba(226, 232, 240, 0.72)'
          ctx.fillText(text.slice(0, 10), sn.x, sn.y + r + 4)
        }

        ctx.restore()
      }

      // Clean minimal hover pill
      if (curHovered && curHovered !== curSelected) {
        const hNode = curNodes.find((n) => n.id === curHovered)
        const hp = sim.get(curHovered)
        if (hNode && hp) drawHoverPill(ctx, hNode, hp.x, hp.y, cam.zoom)
      }

      ctx.restore()
      ctx.restore()
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)
      canvas.removeEventListener('dblclick', onDoubleClick)
      canvas.removeEventListener('wheel', onWheel)
    }
  }, [])

  return (
    <Host>
      <Canvas
        ref={canvasRef}
        role="img"
        aria-label="Proof-of-Ink Chain timeline visualization"
      />
    </Host>
  )
}

function drawEdge(
  ctx: CanvasRenderingContext2D,
  edge: EdgeRecord,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  viewMode: ChainViewMode,
  alpha: number,
  emphasized: boolean
) {
  ctx.save()
  ctx.globalAlpha = alpha

  if (edge.isSpine) {
    ctx.strokeStyle = emphasized ? '#FFFFFF' : '#E6007A'
    ctx.lineWidth = emphasized ? 2.6 : 2.1
    if (!edge.verified) ctx.setLineDash([6, 4])
  } else {
    ctx.strokeStyle = emphasized
      ? '#01FFFF'
      : edge.verified
      ? 'rgba(226, 232, 240, 0.75)'
      : 'rgba(148, 163, 184, 0.6)'
    ctx.lineWidth = emphasized ? 2 : edge.verified ? 1.3 : 1
    if (!edge.verified) ctx.setLineDash([3, 4])
  }

  ctx.beginPath()
  if (viewMode === 'spine' && !edge.isSpine) {
    // Crisp architectural fishbone rib
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
  } else if (viewMode === 'river') {
    const cx = x1 + (x2 - x1) * 0.5
    ctx.moveTo(x1, y1)
    ctx.bezierCurveTo(cx, y1, cx, y2, x2, y2)
  } else {
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
  }
  ctx.stroke()
  ctx.setLineDash([])
  ctx.restore()
}

function drawHoverPill(
  ctx: CanvasRenderingContext2D,
  node: PoiChainNode,
  x: number,
  y: number,
  zoom: number
) {
  ctx.save()
  const inv = 1 / Math.max(0.5, Math.min(1.4, zoom))
  ctx.translate(x, y - 24 * inv)
  ctx.scale(inv, inv)

  const title = node.name
    ? `${node.name}${node.index ? ` (${node.index})` : ''}`
    : node.index ?? node.short
  const meta = `${node.date} · ${STATE_META[node.state].label}`

  ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace'
  const w1 = ctx.measureText(title).width
  ctx.font = '400 10px system-ui, -apple-system, sans-serif'
  const w2 = ctx.measureText(meta).width
  const bw = Math.max(w1, w2) + 20
  const bh = 36

  ctx.fillStyle = 'rgba(10, 12, 18, 0.94)'
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.roundRect(-bw / 2, -bh, bw, bh, 6)
  ctx.fill()
  ctx.stroke()

  ctx.textAlign = 'center'
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillText(title, 0, -bh + 14)
  ctx.fillStyle = 'rgba(203, 213, 225, 0.72)'
  ctx.font = '400 10px system-ui, -apple-system, sans-serif'
  ctx.fillText(meta, 0, -bh + 27)
  ctx.restore()
}

const Host = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
`

const Canvas = styled.canvas`
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
`
