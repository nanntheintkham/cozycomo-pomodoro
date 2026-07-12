export type TimerMode = 'focus' | 'shortBreak' | 'longBreak'

export type TimerStatus = 'idle' | 'running' | 'paused'

export type ThemeId = 'cafe' | 'garden' | 'library' | 'night'

export type MascotMood = 'idle' | 'focus' | 'shortBreak' | 'longBreak' | 'celebrate'

export interface Task {
  id: string
  title: string
  notes?: string
  completed: boolean
  createdAt: string
  completedAt?: string
  estimatedPomodoros: number
  completedPomodoros: number
}

export interface TimerSettings {
  focusDuration: number // minutes
  shortBreakDuration: number
  longBreakDuration: number
  longBreakInterval: number // number of focus sessions before a long break
  autoStartBreaks: boolean
  autoStartFocus: boolean
}

export interface SoundSettings {
  soundEnabled: boolean
  tickingEnabled: boolean
  volume: number // 0-1
}

export interface AppSettings {
  timer: TimerSettings
  sound: SoundSettings
  notificationsEnabled: boolean
  darkMode: boolean
  theme: ThemeId
  focusAtmosphere: boolean
  userName: string
}

export interface SessionRecord {
  id: string
  mode: TimerMode
  completedAt: string // ISO date string
  durationMinutes: number
  taskId?: string
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: 'sparkle' | 'flame' | 'trophy' | 'clock'
  isUnlocked: (stats: { totalPomodoros: number; streak: number; totalFocusMinutes: number }) => boolean
}

export interface UnlockedAchievement {
  id: string
  unlockedAt: string
}
