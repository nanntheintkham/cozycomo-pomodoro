import { useLocalStorage } from '@/hooks/useLocalStorage'
import type { AppSettings } from '@/types'

export const DEFAULT_SETTINGS: AppSettings = {
  timer: {
    focusDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    longBreakInterval: 4,
    autoStartBreaks: false,
    autoStartFocus: false,
  },
  sound: {
    soundEnabled: true,
    tickingEnabled: false,
    volume: 0.5,
  },
  notificationsEnabled: false,
  darkMode: false,
  theme: 'cafe',
  focusAtmosphere: false,
  userName: '',
}

export function useSettings() {
  const [settings, setSettings] = useLocalStorage<AppSettings>('cozycomo:settings', DEFAULT_SETTINGS)

  function updateTimerSettings(patch: Partial<AppSettings['timer']>) {
    setSettings((prev) => ({ ...prev, timer: { ...prev.timer, ...patch } }))
  }

  function updateSoundSettings(patch: Partial<AppSettings['sound']>) {
    setSettings((prev) => ({ ...prev, sound: { ...prev.sound, ...patch } }))
  }

  function updateSettings(patch: Partial<Omit<AppSettings, 'timer' | 'sound'>>) {
    setSettings((prev) => ({ ...prev, ...patch }))
  }

  return { settings, updateTimerSettings, updateSoundSettings, updateSettings, setSettings }
}
