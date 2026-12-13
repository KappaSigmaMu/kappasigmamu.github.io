import type { ChainViewMode, PoiChainNode } from './types'

export type EdgeRecord = {
  id: string
  from: string
  to: string
  isSpine: boolean
  verified: boolean
}

export type GuideMark = {
  id: string
  label: string
  x: number
  y: number
  height?: number
  kind: 'year' | 'backbone' | 'label'
  x2?: number
  y2?: number
}

export type ComputedLayout = {
  targets: Map<string, { x: number; y: number }>
  edges: EdgeRecord[]
  childrenMap: Map<string, string[]>
  parentMap: Map<string, string>
  guides: GuideMark[]
  bounds: { minX: number; maxX: number; minY: number; maxY: number }
}

function buildTopology(nodes: PoiChainNode[], spineIds: string[]) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]))
  const spineSet = new Set(spineIds)
  const parentMap = new Map<string, string>()
  const childrenMap = new Map<string, string[]>()
  const edges: EdgeRecord[] = []

  // Backbone sequential spine edges
  for (let i = 1; i < spineIds.length; i++) {
    const prev = spineIds[i - 1]
    const curr = spineIds[i]
    const currNode = nodeMap.get(curr)
    // Prefer direct ink parent if it is the immediately preceding spine head, else keep continuous backbone
    const directParent = currNode?.parentId
    const isDirectFromPrev = directParent === prev && isVerifiedLink(currNode)
    edges.push({
      id: `spine:${prev}->${curr}`,
      from: prev,
      to: curr,
      isSpine: true,
      verified: isDirectFromPrev
    })
    parentMap.set(curr, directParent && nodeMap.has(directParent) ? directParent : prev)
  }

  // Non-spine edges (round ribs and sub-branches)
  for (const node of nodes) {
    if (spineSet.has(node.id)) continue
    if (node.parentId && nodeMap.has(node.parentId)) {
      parentMap.set(node.id, node.parentId)
      const kids = childrenMap.get(node.parentId) ?? []
      kids.push(node.id)
      childrenMap.set(node.parentId, kids)
      edges.push({
        id: `rib:${node.parentId}->${node.id}`,
        from: node.parentId,
        to: node.id,
        isSpine: false,
        verified: isVerifiedLink(node)
      })
    }
  }

  // Also register spine children in childrenMap for inspector lineage navigation
  const allChildrenMap = new Map<string, string[]>()
  for (const [child, parent] of parentMap) {
    const list = allChildrenMap.get(parent) ?? []
    list.push(child)
    allChildrenMap.set(parent, list)
  }

  // Sort ribs deterministically (verified links first, then date)
  for (const [, kids] of childrenMap) {
    kids.sort((a, b) => {
      const na = nodeMap.get(a)
      const nb = nodeMap.get(b)
      if (!na || !nb) return 0
      const va = isVerifiedLink(na)
      if (va !== isVerifiedLink(nb)) return va ? -1 : 1
      return na.date.localeCompare(nb.date)
    })
  }

  return { nodeMap, spineSet, parentMap, ribChildrenMap: childrenMap, allChildrenMap, edges }
}

function isVerifiedLink(node: PoiChainNode | undefined): boolean {
  return node?.linkSource === 'ink' || node?.linkSource === 'chain'
}

/**
 * Classic fishbone diagram ("espinha de peixe"):
 * - Clean horizontal central backbone of Head vertebrae (2020 -> 2026)
 * - Diagonal ribs alternating above & below each vertebra for candidates entering in that round
 */
function computeSpineLayout(nodes: PoiChainNode[], spineIds: string[]): ComputedLayout {
  const { nodeMap, spineSet, parentMap, ribChildrenMap, allChildrenMap, edges } = buildTopology(nodes, spineIds)
  const targets = new Map<string, { x: number; y: number }>()
  const guides: GuideMark[] = []

  // Lay out spine vertebrae left-to-right with adaptive spacing so busy rounds never crowd
  let cursorX = 0
  const spineX = new Map<string, number>()
  const seenYears = new Set<string>()

  for (let i = 0; i < spineIds.length; i++) {
    const headId = spineIds[i]
    const node = nodeMap.get(headId)
    const ribs = ribChildrenMap.get(headId) ?? []
    const ribDepth = Math.ceil(ribs.length / 2)
    // Add modest horizontal cushion before busy vertebrae
    if (i > 0) {
      const prevRibs = ribChildrenMap.get(spineIds[i - 1])?.length ?? 0
      const step = 46 + Math.min(54, Math.max(prevRibs, ribs.length) * 6.5)
      cursorX += step
    }

    spineX.set(headId, cursorX)
    targets.set(headId, { x: cursorX, y: 0 })

    // Year guide tick on first vertebra of each year
    const year = node?.date?.slice(0, 4)
    if (year && !seenYears.has(year)) {
      seenYears.add(year)
      guides.push({
        id: `year-${year}`,
        label: year,
        x: cursorX,
        y: -310,
        height: 620,
        kind: 'year'
      })
    }

    // Place diagonal ribs alternating above (-1) and below (+1)
    let upIdx = 0
    let downIdx = 0
    for (let r = 0; r < ribs.length; r++) {
      const ribId = ribs[r]
      const side = r % 2 === 0 ? -1 : 1
      const slot = side === -1 ? upIdx++ : downIdx++
      // Angled fishbone rib: sweeps slightly forward (+x) and outward (±y)
      const dist = 54 + slot * 44
      const rx = cursorX + dist * 0.42
      const ry = side * dist
      targets.set(ribId, { x: rx, y: ry })

      // Any nested children off a rib branch cleanly horizontally outward
      const subKids = ribChildrenMap.get(ribId) ?? []
      subKids.forEach((subId, sIdx) => {
        targets.set(subId, {
          x: rx + 48 + sIdx * 36,
          y: ry + side * (22 + sIdx * 24)
        })
      })
    }

    // Extra breathing room after tall ribs
    if (ribDepth >= 4) cursorX += 24
  }

  // Backbone guide line
  guides.push({
    id: 'backbone-axis',
    label: '',
    x: -40,
    y: 0,
    x2: cursorX + 40,
    y2: 0,
    kind: 'backbone'
  })

  // Center horizontally around x=0
  const allX = Array.from(targets.values()).map((p) => p.x)
  const midX = (Math.min(...allX) + Math.max(...allX)) / 2
  for (const p of targets.values()) p.x -= midX
  for (const g of guides) {
    g.x -= midX
    if (g.x2 !== undefined) g.x2 -= midX
  }

  // Keep spineSet reference clean
  void spineSet
  return finalize(targets, edges, allChildrenMap, parentMap, guides)
}

/**
 * Chain River:
 * - Organic undulating spine flowing chronologically left-to-right
 * - Intake rounds fan smoothly like river tributaries above and below the current
 */
function computeRiverLayout(nodes: PoiChainNode[], spineIds: string[]): ComputedLayout {
  const { nodeMap, parentMap, ribChildrenMap, allChildrenMap, edges } = buildTopology(nodes, spineIds)
  const targets = new Map<string, { x: number; y: number }>()
  const guides: GuideMark[] = []

  let cursorX = 0
  const seenYears = new Set<string>()

  for (let i = 0; i < spineIds.length; i++) {
    const headId = spineIds[i]
    const node = nodeMap.get(headId)
    const ribs = ribChildrenMap.get(headId) ?? []
    if (i > 0) {
      const prevRibs = ribChildrenMap.get(spineIds[i - 1])?.length ?? 0
      cursorX += 46 + Math.min(50, Math.max(prevRibs, ribs.length) * 6)
    }

    // Gentle meandering river bend
    const riverY = Math.sin(i * 0.24) * 76 + Math.cos(i * 0.11) * 32
    targets.set(headId, { x: cursorX, y: riverY })

    const year = node?.date?.slice(0, 4)
    if (year && !seenYears.has(year)) {
      seenYears.add(year)
      guides.push({
        id: `year-${year}`,
        label: year,
        x: cursorX,
        y: -360,
        height: 720,
        kind: 'year'
      })
    }

    // Flow ribs smoothly into parallel tributary arcs
    ribs.forEach((ribId, rIdx) => {
      const side = rIdx % 2 === 0 ? -1 : 1
      const tier = Math.floor(rIdx / 2) + 1
      const rx = cursorX + 26 + tier * 24
      const ry = riverY + side * (48 + tier * 42)
      targets.set(ribId, { x: rx, y: ry })

      const subKids = ribChildrenMap.get(ribId) ?? []
      subKids.forEach((subId, sIdx) => {
        targets.set(subId, {
          x: rx + 42 + sIdx * 34,
          y: ry + side * (22 + sIdx * 20)
        })
      })
    })
  }

  const allX = Array.from(targets.values()).map((p) => p.x)
  const midX = (Math.min(...allX) + Math.max(...allX)) / 2
  for (const p of targets.values()) p.x -= midX
  for (const g of guides) g.x -= midX

  return finalize(targets, edges, allChildrenMap, parentMap, guides)
}

/**
 * Archipelago:
 * - Spine winds in a calm golden-ratio spiral across space
 * - Each Head's intake round blooms as a compact radial flower/island around its Head vertebra
 */
function computeArchipelagoLayout(nodes: PoiChainNode[], spineIds: string[]): ComputedLayout {
  const { nodeMap, parentMap, ribChildrenMap, allChildrenMap, edges } = buildTopology(nodes, spineIds)
  const targets = new Map<string, { x: number; y: number }>()
  const guides: GuideMark[] = []

  // Group spine into organic clusters along a serene open spiral from Genesis (center) outward
  const placedCenters: Array<{ x: number; y: number; r: number }> = []
  const seenYears = new Set<string>()

  let angle = -Math.PI * 0.75
  let radius = 0

  for (let i = 0; i < spineIds.length; i++) {
    const headId = spineIds[i]
    const node = nodeMap.get(headId)
    const ribs = ribChildrenMap.get(headId) ?? []
    const islandRadius = ribs.length === 0 ? 28 : ribs.length <= 3 ? 62 : 84 + Math.min(34, ribs.length * 4)

    let cx = 0
    let cy = 0
    if (i > 0) {
      // Advance gently along a wide spiral until clear of earlier islands
      for (let step = 0; step < 500; step++) {
        angle += 0.14 / Math.max(1, radius / 220)
        radius += 2.6
        const tx = Math.cos(angle) * radius * 1.24
        const ty = Math.sin(angle) * radius * 0.92
        const clear = !placedCenters.some(
          (p) => Math.hypot(p.x - tx, p.y - ty) < p.r + islandRadius + 24
        )
        if (clear) {
          cx = tx
          cy = ty
          break
        }
      }
    }

    placedCenters.push({ x: cx, y: cy, r: islandRadius })
    targets.set(headId, { x: cx, y: cy })

    const year = node?.date?.slice(0, 4)
    if (year && !seenYears.has(year)) {
      seenYears.add(year)
      guides.push({
        id: `year-${year}`,
        label: year,
        x: cx,
        y: cy - islandRadius - 12,
        kind: 'label'
      })
    }

    // Arrange round siblings in a clean radial bloom around their Head
    if (ribs.length) {
      const baseAngle = Math.atan2(cy, cx)
      ribs.forEach((ribId, rIdx) => {
        const a = baseAngle + (rIdx / ribs.length) * Math.PI * 2
        const ring = ribs.length > 8 && rIdx % 2 === 1 ? islandRadius * 0.96 : islandRadius * 0.68
        const rx = cx + Math.cos(a) * ring
        const ry = cy + Math.sin(a) * ring
        targets.set(ribId, { x: rx, y: ry })

        const subKids = ribChildrenMap.get(ribId) ?? []
        subKids.forEach((subId, sIdx) => {
          const sa = a + (sIdx - (subKids.length - 1) / 2) * 0.35
          targets.set(subId, {
            x: rx + Math.cos(sa) * 42,
            y: ry + Math.sin(sa) * 42
          })
        })
      })
    }
  }

  return finalize(targets, edges, allChildrenMap, parentMap, guides)
}

function finalize(
  targets: Map<string, { x: number; y: number }>,
  edges: EdgeRecord[],
  childrenMap: Map<string, string[]>,
  parentMap: Map<string, string>,
  guides: GuideMark[]
): ComputedLayout {
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity

  for (const p of targets.values()) {
    if (p.x < minX) minX = p.x
    if (p.x > maxX) maxX = p.x
    if (p.y < minY) minY = p.y
    if (p.y > maxY) maxY = p.y
  }

  return {
    targets,
    edges,
    childrenMap,
    parentMap,
    guides,
    bounds: {
      minX: Number.isFinite(minX) ? minX - 90 : -500,
      maxX: Number.isFinite(maxX) ? maxX + 90 : 500,
      minY: Number.isFinite(minY) ? minY - 90 : -320,
      maxY: Number.isFinite(maxY) ? maxY + 90 : 320
    }
  }
}

export function computeChainLayout(
  nodes: PoiChainNode[],
  spineIds: string[],
  viewMode: ChainViewMode
): ComputedLayout {
  if (viewMode === 'river') return computeRiverLayout(nodes, spineIds)
  if (viewMode === 'archipelago') return computeArchipelagoLayout(nodes, spineIds)
  return computeSpineLayout(nodes, spineIds)
}
