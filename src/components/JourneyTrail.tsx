import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import styled, { keyframes } from 'styled-components'
import { journeyStep, PROFILE_LEVELS, type ProfileLevel } from '@/account/profile'

type Point = { x: number; y: number; top: number; bottom: number }
type Segment = { d: string; style: CSSProperties & { '--sway': string } }

// The two clear lanes are between columns on desktop and beside the copy on phones.
// Keep every successive control point lower, even when a paragraph wraps.
function rail(from: number, to: number, bend: number) {
  const y = (fraction: number) => from + (to - from) * fraction
  return `C${22 + bend} ${y(0.16)} ${22 - bend * 1.35} ${y(0.24)} 18 ${y(0.41)}
    S${22 + bend * 1.6} ${y(0.65)} 22 ${y(0.77)}
    Q${22 - bend} ${y(0.92)} 22 ${to}`
}

function route(a: Point, b: Point, width: number, mobile: boolean, index: number, sway: number) {
  const start = `M${a.x} ${a.y}`
  const direction = index % 2 === 0 ? 1 : -1
  if (mobile) {
    const exit = a.bottom + 6
    const enter = b.top - 6
    const bend = direction * (13 + sway * 2)
    return `${start} C${a.x - 24} ${a.y + 28} 22 ${exit - 30} 22 ${exit}
      ${rail(exit, enter, bend)} C34 ${enter + 28} ${b.x - 46} ${b.y - 34} ${b.x} ${b.y}`
  }
  const mid = width * 0.5
  const wave = direction * width * (0.085 + sway * 0.014)
  const y = (fraction: number) => a.y + (b.y - a.y) * fraction
  const turn = [0.32, 0.41, 0.29, 0.24][index] + direction * sway * 0.025
  return `${start} C${a.x + wave} ${y(0.06)} ${mid + wave} ${y(0.12)} ${mid + wave * 0.52} ${y(turn)}
    C${mid + wave * 0.25} ${y(turn + 0.08)} ${mid - wave} ${y(0.55)} ${mid - wave * 0.58} ${y(0.66)}
    S${b.x - wave} ${y(0.82)} ${b.x} ${b.y}`
}

export function JourneyTrail({ children }: { children: ReactNode }) {
  const trail = useRef<HTMLDivElement>(null)
  const [paths, setPaths] = useState<{ main: Segment[]; branch: string }>()

  useLayoutEffect(() => {
    const root = trail.current!
    const observer = new ResizeObserver(() => {
      const { left, top, width } = root.getBoundingClientRect()
      const mobile = window.innerWidth < 768
      const point = (level: ProfileLevel): Point => {
        const node = root.querySelector(`[data-waypoint="${level}"]`)!
        const dot = node.getBoundingClientRect()
        const art = node.closest('[data-artwork]')!.getBoundingClientRect()
        return {
          x: dot.left + dot.width / 2 - left,
          y: dot.top + dot.height / 2 - top,
          top: art.top - top,
          bottom: art.bottom - top
        }
      }
      const stops = PROFILE_LEVELS.map(point)
      const member = stops[PROFILE_LEVELS.indexOf('cyborg')]
      const defender = point('defender')
      const main = stops.slice(1).map((stop, i) => {
        const curve = (sway: number) => route(stops[i], stop, width, mobile, i, sway).replace(/\s+/g, ' ')
        return { d: curve(-1), style: { '--sway': `path("${curve(1)}")` } }
      })
      const drop = (defender.y - member.y) * 0.46
      const branch = `M${member.x} ${member.y} C${member.x - 16} ${member.y + drop}
        ${defender.x + 16} ${defender.y - drop} ${defender.x} ${defender.y}`
      setPaths({ main, branch })
    })
    observer.observe(root)
    root.querySelectorAll('li, aside').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <MapFrame ref={trail}>
      {/* Each path sits above its departure image and below its destination. */}
      {paths?.main.map(({ d, style }, i) => (
        <svg key={PROFILE_LEVELS[i]} aria-hidden="true" style={{ zIndex: i + 1 }}>
          <path d={d} style={style} />
          {PROFILE_LEVELS[i] === 'cyborg' && (
            <path d={paths.branch} stroke="#01ffff" strokeDasharray="1 5.5" />
          )}
        </svg>
      ))}
      <ol aria-label="The journey">{children}</ol>
    </MapFrame>
  )
}

const drift = keyframes`to { stroke-dashoffset: -52; }`
const sway = keyframes`to { d: var(--sway); }`

const MapFrame = styled.div`
  position: relative;
  isolation: isolate;
  ol { margin: 0; padding: 0; list-style: none; }
  ${PROFILE_LEVELS.map((level) => `
    [data-artwork='${level}'] img { z-index: ${journeyStep(level) - 1}; }
  `).join('')}
  [data-artwork='defender'] img { z-index: ${journeyStep('cyborg')}; }
  [data-artwork] img { position: relative; }
  [data-waypoint] { z-index: ${PROFILE_LEVELS.length}; }
  > svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    fill: none;
    stroke: #ff58ac;
    stroke-width: 2;
    stroke-dasharray: 5 8;
    stroke-linecap: round;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${drift} 5s linear infinite;
      path:first-child { animation: ${sway} 4s ease-in-out infinite alternate; }
    }
  }
`
