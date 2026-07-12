import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { TimerMode, TimerStatus } from '@/types'

const MESSAGES: Record<TimerMode, string[]> = {
  focus: [
    'You can do it ✨',
    'Time to focus 🌸',
    'One task at a time 🌼',
    'Your future self will thank you',
    'Small steps, steady progress 🍃',
  ],
  shortBreak: [
    'Great job! Take a little break 💕',
    'Stretch, sip, smile ☕',
    'You’ve earned this pause',
    'Breathe in, breathe out 🌤️',
  ],
  longBreak: [
    'Wonderful work today 🌙',
    'Rest well, you deserve it 💜',
    'Recharge time — no rush',
    'Look how far you’ve come ⭐',
  ],
}

const IDLE_MESSAGE = 'Ready when you are 🌱'

interface MotivationalMessageProps {
  mode: TimerMode
  status: TimerStatus
  className?: string
}

export function MotivationalMessage({ mode, status, className }: MotivationalMessageProps) {
  const pool = useMemo(() => MESSAGES[mode], [mode])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    setIndex(0)
  }, [mode])

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % pool.length)
    }, 7000)
    return () => window.clearInterval(id)
  }, [pool])

  const message = status === 'idle' ? IDLE_MESSAGE : pool[index]

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        <motion.p
          key={message}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4 }}
          className="text-center font-body text-sm font-medium text-latte-400"
        >
          {message}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
