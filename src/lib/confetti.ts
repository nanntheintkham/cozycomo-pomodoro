import confetti from 'canvas-confetti'

const PASTEL_COLORS = ['#FFD6E0', '#E5D4F0', '#CCE5FF', '#D4E5D4', '#FFF1DF', '#F997B3']

export function fireCelebration() {
  const duration = 1600
  const end = Date.now() + duration

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 60,
      startVelocity: 45,
      origin: { x: 0, y: 0.7 },
      colors: PASTEL_COLORS,
      scalar: 0.9,
      shapes: ['circle'],
    })
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 60,
      startVelocity: 45,
      origin: { x: 1, y: 0.7 },
      colors: PASTEL_COLORS,
      scalar: 0.9,
      shapes: ['circle'],
    })
    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  }

  frame()

  confetti({
    particleCount: 60,
    spread: 90,
    origin: { y: 0.5 },
    colors: PASTEL_COLORS,
    scalar: 1,
    gravity: 0.6,
    ticks: 200,
  })
}
