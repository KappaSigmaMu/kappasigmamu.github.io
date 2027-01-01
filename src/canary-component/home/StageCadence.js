/* eslint-disable react/prop-types */
import { useFrame, useThree } from '@react-three/fiber'
import { useLayoutEffect, useRef } from 'react'

const INPUT_EVENTS = ['pointerdown', 'pointermove', 'pointerup', 'pointerleave', 'wheel', 'keydown']
// Windows under 36 FPS in a row before the stage reports lag: about 2.6 s.
const LAG_WINDOWS = 4

// Count only intervals for which we requested the next display frame. Timer gaps,
// background time and the first frame after a wake tell us nothing about GPU load.
// Returns true once a settled scene has stayed slow for LAG_WINDOWS windows.
function sample(c, now, adjustDpr, settled) {
  let lagging = false
  if (c.last) {
    // Bound the weight of a shader compile without ignoring sustained low FPS.
    c.elapsed += Math.min(now - c.last, 100)
    c.frames++
    if (c.elapsed >= 650) {
      const fps = c.frames * 1000 / c.elapsed
      c.fast = fps >= 55 ? c.fast + 1 : 0
      c.slow = fps < 36 ? c.slow + 1 : 0
      // Loads and view changes compile shaders, which says nothing about steady load.
      c.lag = settled && fps < 36 ? c.lag + 1 : 0
      if (c.lag >= LAG_WINDOWS) {
        lagging = true
        c.lag = 0
      }
      if (c.slow >= 2) {
        adjustDpr(-0.25)
        c.slow = 0
      } else if (c.fast >= 9) {
        adjustDpr(0.25)
        c.fast = 0
      }
      c.elapsed = 0
      c.frames = 0
    }
  } else {
    c.frames = c.elapsed = c.slow = c.fast = c.lag = 0
  }
  c.last = now
  return lagging
}

export function StageCadence({
  stageRef, wrapperRef, reducedMotion, selectedNodeId, glitching, adjustDpr, settled, onSlow
}) {
  const invalidate = useThree(state => state.invalidate)
  const set = useThree(state => state.set)
  const clock = useThree(state => state.clock)
  const cadence = useRef({ timer: 0, until: 0, last: 0, elapsed: 0, frames: 0, fast: 0, slow: 0, lag: 0 })

  useLayoutEffect(() => {
    const c = cadence.current
    const stage = stageRef.current
    const wrapper = wrapperRef.current
    let intersecting = true
    const wake = () => {
      if (stage.paused) return
      c.until = performance.now() + 350
      invalidate()
    }
    const visibility = () => {
      const paused = document.hidden || !intersecting
      if (paused === stage.paused) return
      stage.paused = paused
      // setFrameloop restarts Three's clock. Suspend scheduling alone instead,
      // including OrbitControls' own invalidations while David auto-rotates.
      set({ frameloop: paused ? 'never' : 'demand' })
      if (paused) {
        clearTimeout(c.timer)
        c.timer = c.timerAt = 0
        c.last = 0
      } else {
        clock.oldTime = performance.now()
        wake()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting
      visibility()
    })
    observer.observe(wrapper)
    document.addEventListener('visibilitychange', visibility)
    for (const event of INPUT_EVENTS) wrapper.addEventListener(event, wake, { capture: true, passive: true })
    c.tick = () => {
      c.timer = c.timerAt = 0
      invalidate()
    }
    visibility()
    return () => {
      clearTimeout(c.timer)
      c.timer = c.timerAt = 0
      observer.disconnect()
      document.removeEventListener('visibilitychange', visibility)
      for (const event of INPUT_EVENTS) wrapper.removeEventListener(event, wake, true)
    }
  }, [stageRef, wrapperRef, invalidate, set, clock])

  // React-driven changes (including keyboard navigation) can arrive with the
  // canvas completely asleep. Allow node colors and camera changes to settle.
  useLayoutEffect(() => {
    cadence.current.until = performance.now() + 350
    invalidate()
  })

  useFrame(() => {
    const s = stageRef.current
    if (s.paused) return
    const c = cadence.current
    const now = performance.now()
    const { look, floorPose } = s
    const showcase = s.phase === '3d'
    const animatedFloor = look.floor === 'water' ? clock.elapsedTime < s.rippleUntil : look.floor !== 'off'
    const blinking = showcase && !reducedMotion && s.blinkActive === true
    const active = blinking || s.transition || s.phase === 'david' || selectedNodeId != null || glitching || now < c.until ||
      (showcase && (look.animation !== 'none' || floorPose?.moving || floorPose?.revealing ||
        (!reducedMotion && (animatedFloor || look.lighting === 'storm' || look.lighting === 'aurora'))))
    if (active) {
      if (c.timer) {
        clearTimeout(c.timer)
        c.timer = c.timerAt = 0
      }
      if (s.phase !== '2d' || s.transition) {
        if (sample(c, now, adjustDpr, settled && !s.transition)) onSlow?.(look.quality)
      } else c.last = 0
      invalidate()
    } else {
      c.last = 0
      // One coalesced timer serves ash cadence and the next blink deadline;
      // an earlier deadline preempts a pending later one.
      let delay = Infinity
      if (showcase && !reducedMotion) {
        if (look.particles) delay = s.degraded ? 48 : 32
        if (Number.isFinite(s.blinkAt)) {
          delay = Math.min(delay, Math.max(0, (s.blinkAt - clock.elapsedTime) * 1000))
        }
      }
      if (delay !== Infinity) {
        const at = now + delay
        if (!c.timer || at < c.timerAt - 1) {
          clearTimeout(c.timer)
          c.timerAt = at
          c.timer = window.setTimeout(c.tick, delay)
        }
      }
    }
  })
  return null
}
