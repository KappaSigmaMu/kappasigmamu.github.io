type Vec3 = [number, number, number]
type Side = 'left' | 'right' | 'center'

// A patch of skin on the statue: the surface within `r` of segment a-b that faces `o`
// (cosine above `cos`) and sits at least `m` beyond the segment along `o`.
type Patch = { a: Vec3; b: Vec3; r: number; o: Vec3; cos: number; m: number }
type Region = { label: string; patches: Partial<Record<Side, Patch>> }

type Placement = {
  address: string
  region: string
  // Where the mark is drawn. A guess unless `sideKnown`; told by the member when `sideConfirmed`.
  side: Side
  sideKnown: boolean
  sideConfirmed: boolean
  // Mean probability of `region` across the readings, with its 95% confidence interval.
  p: number
  lo: number
  hi: number
  alts: [string, number][]
  pLeft: number | null
  pos: Vec3
  normal: Vec3
}

type Anatomy = { regions: Record<string, Region>; placements: Placement[] }
type HeatSource = Patch & { weight: number }

const MAX_HEAT = 8
// Mark colours, from the least to the most confident placement.
const LOW_CONFIDENCE = '#7d6577'
const HIGH_CONFIDENCE = '#e6007a'

let anatomy: Promise<Anatomy> | undefined

function loadAnatomy(): Promise<Anatomy> {
  return (anatomy ??= fetch(`${process.env.PUBLIC_URL || ''}/poi-anatomy.json`)
    .then((response) => {
      if (!response.ok) throw new Error(`Anatomy data unavailable (${response.status})`)
      return response.json() as Promise<Anatomy>
    })
    .catch((error: unknown) => {
      anatomy = undefined
      throw error
    }))
}

// How a placement's probability splits across the sides of a region.
function sideWeights(placement: Placement, region: Region): Partial<Record<Side, number>> {
  const { left, right, center } = region.patches
  if (!left || !right) return { center: 1 }
  if (placement.side === 'center' && center) return { center: 1 }
  const pLeft = placement.sideKnown && placement.pLeft !== null ? placement.pLeft : 0.5
  return { left: pLeft, right: 1 - pLeft }
}

// Every patch the tattoo may sit on, weighted by its probability, strongest first.
function heatSources(placement: Placement, regions: Anatomy['regions']): HeatSource[] {
  const sources: HeatSource[] = []
  for (const [id, p] of [[placement.region, placement.p] as [string, number], ...placement.alts]) {
    const region = regions[id]
    if (!region) continue
    for (const [side, weight] of Object.entries(sideWeights(placement, region)) as [Side, number][]) {
      const patch = region.patches[side]
      if (patch && weight > 0) sources.push({ ...patch, weight: p * weight })
    }
  }
  return sources.sort((a, b) => b.weight - a.weight).slice(0, MAX_HEAT)
}

function sideLabel({ side, sideKnown, sideConfirmed }: Placement): string {
  if (side === 'center') return 'centre'
  if (sideConfirmed) return `${side}, confirmed`
  return sideKnown ? side : 'side unknown'
}

const percent = (value: number) => `${Math.round(value * 100)}%`

export type { Anatomy, HeatSource, Patch, Placement, Region, Side, Vec3 }
export {
  HIGH_CONFIDENCE, LOW_CONFIDENCE, MAX_HEAT, heatSources, loadAnatomy, percent, sideLabel, sideWeights
}
