import { useMemo } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import type { Achievement, SessionRecord, TimerMode, UnlockedAchievement } from '@/types'

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function toDateKey(iso: string) {
  return iso.slice(0, 10) // YYYY-MM-DD
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-pomodoro',
    title: 'First Pomodoro',
    description: 'Complete your very first focus session',
    icon: 'sparkle',
    isUnlocked: (s) => s.totalPomodoros >= 1,
  },
  {
    id: 'five-sessions',
    title: 'Getting Into Flow',
    description: 'Complete 5 focus sessions',
    icon: 'trophy',
    isUnlocked: (s) => s.totalPomodoros >= 5,
  },
  {
    id: 'seven-day-streak',
    title: '7-Day Streak',
    description: 'Keep your streak alive for 7 days',
    icon: 'flame',
    isUnlocked: (s) => s.streak >= 7,
  },
  {
    id: 'hundred-minutes',
    title: '100 Focus Minutes',
    description: 'Rack up 100 minutes of total focus time',
    icon: 'clock',
    isUnlocked: (s) => s.totalFocusMinutes >= 100,
  },
]

export function useStats() {
  const [sessions, setSessions] = useLocalStorage<SessionRecord[]>('cozycomo:sessions', [])
  const [unlocked, setUnlocked] = useLocalStorage<UnlockedAchievement[]>('cozycomo:achievements', [])

  function logSession(mode: TimerMode, durationMinutes: number, taskId?: string) {
    const record: SessionRecord = {
      id: createId(),
      mode,
      completedAt: new Date().toISOString(),
      durationMinutes,
      taskId,
    }
    setSessions((prev) => [...prev, record])
    return record
  }

  const focusSessions = useMemo(() => sessions.filter((s) => s.mode === 'focus'), [sessions])

  const todayKey = toDateKey(new Date().toISOString())

  const todaySessions = useMemo(
    () => focusSessions.filter((s) => toDateKey(s.completedAt) === todayKey),
    [focusSessions, todayKey]
  )

  const todayFocusMinutes = useMemo(
    () => todaySessions.reduce((sum, s) => sum + s.durationMinutes, 0),
    [todaySessions]
  )

  const totalPomodoros = focusSessions.length

  const totalFocusMinutes = useMemo(
    () => focusSessions.reduce((sum, s) => sum + s.durationMinutes, 0),
    [focusSessions]
  )

  const streak = useMemo(() => {
    const days = new Set(focusSessions.map((s) => toDateKey(s.completedAt)))
    if (days.size === 0) return 0

    const cursor = new Date()
    // If nothing logged today yet, streak counting starts from yesterday
    if (!days.has(toDateKey(cursor.toISOString()))) {
      cursor.setDate(cursor.getDate() - 1)
    }

    let count = 0
    while (days.has(toDateKey(cursor.toISOString()))) {
      count += 1
      cursor.setDate(cursor.getDate() - 1)
    }
    return count
  }, [focusSessions])

  const weeklyStats = useMemo(() => {
    const days: { key: string; label: string; minutes: number; pomodoros: number }[] = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = toDateKey(d.toISOString())
      const dayName = d.toLocaleDateString(undefined, { weekday: 'short' })
      const daySessions = focusSessions.filter((s) => toDateKey(s.completedAt) === key)
      days.push({
        key,
        label: dayName,
        minutes: daySessions.reduce((sum, s) => sum + s.durationMinutes, 0),
        pomodoros: daySessions.length,
      })
    }
    return days
  }, [focusSessions])

  const achievementProgress = useMemo(() => {
    const statsForCheck = { totalPomodoros, streak, totalFocusMinutes }
    return ACHIEVEMENTS.map((a) => ({
      ...a,
      unlocked: a.isUnlocked(statsForCheck),
      unlockedAt: unlocked.find((u) => u.id === a.id)?.unlockedAt,
    }))
  }, [totalPomodoros, streak, totalFocusMinutes, unlocked])

  function checkAndUnlockAchievements(): Achievement[] {
    const statsForCheck = { totalPomodoros, streak, totalFocusMinutes }
    const newlyUnlocked: Achievement[] = []
    const alreadyUnlockedIds = new Set(unlocked.map((u) => u.id))

    for (const achievement of ACHIEVEMENTS) {
      if (!alreadyUnlockedIds.has(achievement.id) && achievement.isUnlocked(statsForCheck)) {
        newlyUnlocked.push(achievement)
      }
    }

    if (newlyUnlocked.length > 0) {
      setUnlocked((prev) => [
        ...prev,
        ...newlyUnlocked.map((a) => ({ id: a.id, unlockedAt: new Date().toISOString() })),
      ])
    }

    return newlyUnlocked
  }

  return {
    sessions,
    logSession,
    todaySessions,
    todayFocusMinutes,
    todayPomodoros: todaySessions.length,
    totalPomodoros,
    totalFocusMinutes,
    streak,
    weeklyStats,
    achievements: achievementProgress,
    checkAndUnlockAchievements,
  }
}
