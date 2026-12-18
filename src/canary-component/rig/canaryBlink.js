// Animation estimates, not measured canary rates. Grackles shorten their membrane
// sweep in flight and almost stop blinking on approach (Yorzinski 2020, Fig. 2).
// We also thin out the visible sweeps in cruise, where many are only partial.
const ground = { interval: 2, duration: 0.08 }
const cruise = { interval: 3, duration: 0.05 }
const takeoff = { interval: 5, duration: 0.04 }
const landing = { interval: 30, duration: 0.03 }

function profileFor(state) {
  switch (state) {
    case 'takeoff': return takeoff
    case 'flap':
    case 'glide':
    case 'bound': return cruise
    case 'land': return landing
    default: return ground
  }
}

export function createBlink(random = Math.random) {
  let profile
  let start = 0
  let duration = 0

  function schedule(from) {
    blink.nextAt = from + profile.interval * (0.4 + 1.2 * random())
  }

  const blink = {
    active: false,
    nextAt: Infinity,
    update(now, state) {
      const next = profileFor(state)
      if (!profile) {
        profile = next
        schedule(now)
      } else if (next !== profile) {
        // Preserve the fraction of the wait left, never retime a sweep in progress.
        if (now < blink.nextAt) {
          blink.nextAt = now + (blink.nextAt - now) * next.interval / profile.interval
        }
        profile = next
      }

      if (now >= blink.nextAt) {
        start = blink.nextAt
        duration = profile.duration * (0.9 + 0.2 * random())
        // Sample a late frame at its real phase; discard missed blinks after sleep.
        schedule(now >= start + duration ? now : start)
      }

      blink.active = now < start + duration
      if (!blink.active) return 0
      const phase = (now - start) / duration
      const sweep = phase < 0.4 ? phase / 0.4 : (1 - phase) / 0.6
      return sweep * sweep * (3 - 2 * sweep)
    }
  }
  return blink
}
