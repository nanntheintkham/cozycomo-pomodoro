import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { TimerCard } from '@/components/TimerCard'
import { TaskList } from '@/components/TaskList'
import { StatisticsCard } from '@/components/StatisticsCard'
import { SettingsPanel } from '@/components/SettingsPanel'
import { WelcomeNameDialog } from '@/components/WelcomeNameDialog'
import { useSettings } from '@/hooks/useSettings'
import { useTasks } from '@/hooks/useTasks'
import { useStats } from '@/hooks/useStats'
import { useTimer } from '@/hooks/useTimer'
import { THEMES } from '@/lib/themes'
import { playChime, playCelebration, createTicker } from '@/lib/sounds'
import { fireCelebration } from '@/lib/confetti'
import type { Achievement, TimerMode } from '@/types'

const DAILY_GOAL = 8

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 5) return 'Still up, night owl'
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

function formatDate() {
  return new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export default function App() {
  const { settings, updateTimerSettings, updateSoundSettings, updateSettings } = useSettings()
  const {
    tasks,
    activeTasks,
    currentTask,
    currentTaskId,
    addTask,
    editTask,
    deleteTask,
    toggleComplete,
    selectTask,
    incrementTaskPomodoro,
  } = useTasks()
  const stats = useStats()

  const [celebrating, setCelebrating] = useState(false)
  const [unlockedToast, setUnlockedToast] = useState<Achievement | null>(null)
  const currentTaskIdRef = useRef(currentTaskId)
  currentTaskIdRef.current = currentTaskId

  function handleSessionComplete(mode: TimerMode, durationMinutes: number) {
    stats.logSession(mode, durationMinutes, mode === 'focus' ? currentTaskIdRef.current ?? undefined : undefined)

    if (mode === 'focus' && currentTaskIdRef.current) {
      incrementTaskPomodoro(currentTaskIdRef.current)
    }

    if (settings.sound.soundEnabled) {
      if (mode === 'focus') playCelebration(settings.sound.volume)
      else playChime(settings.sound.volume)
    }

    if (mode === 'focus') {
      fireCelebration()
      setCelebrating(true)
      window.setTimeout(() => setCelebrating(false), 1500)

      const newlyUnlocked = stats.checkAndUnlockAchievements()
      if (newlyUnlocked.length > 0) {
        setUnlockedToast(newlyUnlocked[0])
        window.setTimeout(() => setUnlockedToast(null), 3600)
      }
    }

    if (settings.notificationsEnabled && 'Notification' in window && Notification.permission === 'granted') {
      const title = mode === 'focus' ? 'Focus session complete! 🌸' : 'Break complete 🌱'
      const body = mode === 'focus' ? 'Great job! Time for a little break 💕' : 'Ready to focus again?'
      new Notification(title, { body })
    }
  }

  const timer = useTimer({ settings: settings.timer, onSessionComplete: handleSessionComplete })

  // ticking sound while focus is running
  const tickerRef = useRef(createTicker(() => settings.sound.volume))
  useEffect(() => {
    const ticker = tickerRef.current
    const shouldTick = timer.status === 'running' && timer.mode === 'focus' && settings.sound.tickingEnabled
    if (shouldTick) ticker.start()
    else ticker.stop()
    return () => ticker.stop()
  }, [timer.status, timer.mode, settings.sound.tickingEnabled])

  // apply theme + dark mode to document
  const themeVars = useMemo(() => {
    const theme = THEMES[settings.theme]
    return settings.darkMode ? theme.dark : theme.light
  }, [settings.theme, settings.darkMode])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode)
  }, [settings.darkMode])

  const [focusAtmosphere, setFocusAtmosphere] = useState(false)

  const todayProgress = Math.min(1, stats.todayPomodoros / DAILY_GOAL)
  const showDashboardExtras = !(focusAtmosphere && timer.status === 'running')

  return (
    <div
      className="min-h-screen w-full transition-colors duration-700"
      style={{
        background: `linear-gradient(135deg, ${themeVars.bgFrom}, ${themeVars.bgVia}, ${themeVars.bgTo})`,
        backgroundSize: '200% 200%',
        animation: 'gradientShift 20s ease infinite',
        color: themeVars.text,
      }}
    >
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-center px-4 pb-16 pt-8 sm:px-6">
        <AnimatePresence>
          {showDashboardExtras && (
            <motion.header
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mb-8 flex w-full items-start justify-between"
            >
              <div>
                <p className="font-heading text-2xl sm:text-3xl font-extrabold" style={{ color: themeVars.text }}>
                  {getGreeting()}, {settings.userName || 'friend'} <span aria-hidden>✨</span>
                </p>
                <p className="mt-1 text-sm" style={{ color: themeVars.subtext }}>
                  {formatDate()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex flex-col items-end mr-2">
                  <span className="text-xs font-semibold" style={{ color: themeVars.subtext }}>
                    Today's progress
                  </span>
                  <div className="mt-1 h-2 w-28 overflow-hidden rounded-full bg-white/40">
                    <motion.div
                      className="h-full rounded-full bg-blush-400"
                      initial={false}
                      animate={{ width: `${todayProgress * 100}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>
                <SettingsPanel
                  settings={settings}
                  updateTimerSettings={updateTimerSettings}
                  updateSoundSettings={updateSoundSettings}
                  updateSettings={updateSettings}
                />
              </div>
            </motion.header>
          )}
        </AnimatePresence>

        <div className="flex w-full flex-col items-center gap-6">
          <TimerCard
            mode={timer.mode}
            status={timer.status}
            secondsLeft={timer.secondsLeft}
            progress={timer.progress}
            currentTaskTitle={currentTask?.title}
            celebrating={celebrating}
            focusAtmosphere={focusAtmosphere}
            onStart={timer.start}
            onPause={timer.pause}
            onReset={timer.reset}
            onSkip={timer.skip}
            onSwitchMode={timer.switchMode}
            onToggleFocusAtmosphere={() => setFocusAtmosphere((v) => !v)}
          />

          <AnimatePresence>
            {showDashboardExtras && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                className="flex w-full flex-col items-center gap-6"
              >
                <TaskList
                  tasks={tasks}
                  currentTaskId={currentTaskId}
                  onAdd={addTask}
                  onSelect={selectTask}
                  onToggleComplete={toggleComplete}
                  onDelete={deleteTask}
                  onEdit={(id, title) => editTask(id, { title })}
                />

                <StatisticsCard
                  todayPomodoros={stats.todayPomodoros}
                  todayFocusMinutes={stats.todayFocusMinutes}
                  streak={stats.streak}
                  totalPomodoros={stats.totalPomodoros}
                  weeklyStats={stats.weeklyStats}
                  achievements={stats.achievements}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {unlockedToast && (
          <motion.div
            initial={{ opacity: 0, y: 40, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 40, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-50 flex items-center gap-3 rounded-full bg-white/95 px-5 py-3 shadow-soft"
          >
            <Sparkles className="h-5 w-5 text-blush-500" />
            <div>
              <p className="text-sm font-heading font-bold text-latte-500">Achievement unlocked!</p>
              <p className="text-xs text-latte-400">{unlockedToast.title}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {activeTasks.length === 0 && tasks.length > 0 && (
        <span className="sr-only">All tasks complete</span>
      )}

      <WelcomeNameDialog open={!settings.userName} onSubmit={(name) => updateSettings({ userName: name })} />
    </div>
  )
}
