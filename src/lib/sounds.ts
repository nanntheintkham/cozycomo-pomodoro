let audioCtx: AudioContext | null = null

function getContext() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume()
  }
  return audioCtx
}

/** A soft two-note bell chime, synthesized — no external audio assets. */
export function playChime(volume = 0.5) {
  if (volume <= 0) return
  const ctx = getContext()
  const now = ctx.currentTime
  const notes = [880, 1108.73] // A5, C#6 — a gentle little sparkle

  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq

    const start = now + i * 0.14
    const peak = volume * 0.35
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(peak, start + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.001, start + 1.1)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(start)
    osc.stop(start + 1.2)
  })
}

/** A soft two-tone celebratory flourish for completing a full pomodoro. */
export function playCelebration(volume = 0.5) {
  if (volume <= 0) return
  const ctx = getContext()
  const now = ctx.currentTime
  const notes = [659.25, 783.99, 987.77, 1318.51]

  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.value = freq
    const start = now + i * 0.09
    const peak = volume * 0.3
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(peak, start + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.6)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(start)
    osc.stop(start + 0.7)
  })
}

export interface Ticker {
  start: () => void
  stop: () => void
}

/** A gentle soft tick, looped once per second while focus is running. */
export function createTicker(getVolume: () => number): Ticker {
  let intervalId: number | null = null

  function tick() {
    const volume = getVolume()
    if (volume <= 0) return
    const ctx = getContext()
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = 1200
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(volume * 0.06, now + 0.005)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.09)
  }

  return {
    start() {
      if (intervalId !== null) return
      intervalId = window.setInterval(tick, 1000)
    },
    stop() {
      if (intervalId !== null) {
        window.clearInterval(intervalId)
        intervalId = null
      }
    },
  }
}
