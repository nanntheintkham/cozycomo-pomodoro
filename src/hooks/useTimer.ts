import { useCallback, useEffect, useRef, useState } from 'react'
import type { TimerMode, TimerSettings, TimerStatus } from '@/types'

function durationFor(mode: TimerMode, settings: TimerSettings) {
  switch (mode) {
    case 'focus':
      return settings.focusDuration
    case 'shortBreak':
      return settings.shortBreakDuration
    case 'longBreak':
      return settings.longBreakDuration
  }
}

interface UseTimerOptions {
  settings: TimerSettings
  onSessionComplete: (mode: TimerMode, durationMinutes: number) => void
  onTick?: (secondsLeft: number) => void
}

export function useTimer({ settings, onSessionComplete, onTick }: UseTimerOptions) {
  const [mode, setMode] = useState<TimerMode>('focus')
  const [status, setStatus] = useState<TimerStatus>('idle')
  const [secondsLeft, setSecondsLeft] = useState(settings.focusDuration * 60)
  const [focusCycleCount, setFocusCycleCount] = useState(0)

  const endTimeRef = useRef<number | null>(null)
  const intervalRef = useRef<number | null>(null)
  const modeRef = useRef(mode)
  const settingsRef = useRef(settings)
  modeRef.current = mode
  settingsRef.current = settings

  const totalSeconds = durationFor(mode, settings) * 60

  // Keep the countdown in sync if durations change while idle
  useEffect(() => {
    if (status === 'idle') {
      setSecondsLeft(durationFor(mode, settings) * 60)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.focusDuration, settings.shortBreakDuration, settings.longBreakDuration])

  const clearTick = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const transitionToNextMode = useCallback((finishedMode: TimerMode) => {
    let nextMode: TimerMode
    let nextFocusCycleCount = focusCycleCount

    if (finishedMode === 'focus') {
      nextFocusCycleCount = focusCycleCount + 1
      const interval = settingsRef.current.longBreakInterval
      nextMode = nextFocusCycleCount % interval === 0 ? 'longBreak' : 'shortBreak'
    } else {
      nextMode = 'focus'
    }

    setFocusCycleCount(nextFocusCycleCount)
    setMode(nextMode)
    setSecondsLeft(durationFor(nextMode, settingsRef.current) * 60)

    const shouldAutoStart =
      nextMode === 'focus' ? settingsRef.current.autoStartFocus : settingsRef.current.autoStartBreaks

    if (shouldAutoStart) {
      endTimeRef.current = Date.now() + durationFor(nextMode, settingsRef.current) * 60 * 1000
      setStatus('running')
    } else {
      setStatus('idle')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusCycleCount])

  const handleComplete = useCallback(() => {
    clearTick()
    const finishedMode = modeRef.current
    const duration = durationFor(finishedMode, settingsRef.current)
    onSessionComplete(finishedMode, duration)
    transitionToNextMode(finishedMode)
  }, [clearTick, onSessionComplete, transitionToNextMode])

  useEffect(() => {
    if (status !== 'running') return

    intervalRef.current = window.setInterval(() => {
      if (endTimeRef.current === null) return
      const remaining = Math.round((endTimeRef.current - Date.now()) / 1000)
      if (remaining <= 0) {
        setSecondsLeft(0)
        handleComplete()
      } else {
        setSecondsLeft(remaining)
        onTick?.(remaining)
      }
    }, 250)

    return () => clearTick()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])

  const start = useCallback(() => {
    if (status === 'running') return
    endTimeRef.current = Date.now() + secondsLeft * 1000
    setStatus('running')
  }, [status, secondsLeft])

  const pause = useCallback(() => {
    clearTick()
    setStatus('paused')
  }, [clearTick])

  const reset = useCallback(() => {
    clearTick()
    setStatus('idle')
    setSecondsLeft(durationFor(modeRef.current, settingsRef.current) * 60)
    endTimeRef.current = null
  }, [clearTick])

  const skip = useCallback(() => {
    clearTick()
    transitionToNextMode(modeRef.current)
  }, [clearTick, transitionToNextMode])

  const switchMode = useCallback(
    (newMode: TimerMode) => {
      clearTick()
      setMode(newMode)
      setSecondsLeft(durationFor(newMode, settingsRef.current) * 60)
      setStatus('idle')
      endTimeRef.current = null
    },
    [clearTick]
  )

  return {
    mode,
    status,
    secondsLeft,
    totalSeconds,
    progress: 1 - secondsLeft / totalSeconds,
    focusCycleCount,
    start,
    pause,
    reset,
    skip,
    switchMode,
  }
}
