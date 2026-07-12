import { motion } from 'framer-motion'
import { Pause, Play, RotateCcw, SkipForward, Sparkles } from 'lucide-react'
import { Mascot } from '@/components/Mascot'
import { ProgressRing } from '@/components/ProgressRing'
import { MotivationalMessage } from '@/components/MotivationalMessage'
import { Button } from '@/components/ui/button'
import { MODE_PALETTE } from '@/lib/themes'
import { cn } from '@/lib/utils'
import type { MascotMood, TimerMode, TimerStatus } from '@/types'

interface TimerCardProps {
  mode: TimerMode
  status: TimerStatus
  secondsLeft: number
  progress: number
  currentTaskTitle?: string | null
  celebrating: boolean
  focusAtmosphere: boolean
  onStart: () => void
  onPause: () => void
  onReset: () => void
  onSkip: () => void
  onSwitchMode: (mode: TimerMode) => void
  onToggleFocusAtmosphere: () => void
}

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function getMascotMood(mode: TimerMode, status: TimerStatus, celebrating: boolean): MascotMood {
  if (celebrating) return 'celebrate'
  if (status !== 'running') return 'idle'
  return mode
}

const MODE_ORDER: TimerMode[] = ['focus', 'shortBreak', 'longBreak']

export function TimerCard({
  mode,
  status,
  secondsLeft,
  progress,
  currentTaskTitle,
  celebrating,
  focusAtmosphere,
  onStart,
  onPause,
  onReset,
  onSkip,
  onSwitchMode,
  onToggleFocusAtmosphere,
}: TimerCardProps) {
  const palette = MODE_PALETTE[mode]
  const mascotMood = getMascotMood(mode, status, celebrating)

  return (
    <motion.div
      layout
      className={cn(
        'relative w-full max-w-xl rounded-xl3 border border-white/60 p-6 sm:p-10 shadow-soft backdrop-blur-xl transition-colors duration-700 glass',
        'dark:glass-dark'
      )}
      style={{ boxShadow: `0 20px 60px -20px ${palette.accent}33` }}
    >
      <button
        type="button"
        onClick={onToggleFocusAtmosphere}
        title="Toggle focus atmosphere"
        className={cn(
          'absolute right-5 top-5 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
          focusAtmosphere ? 'bg-blush-400 text-white shadow-softer' : 'bg-white/60 text-latte-400 hover:bg-white/90'
        )}
      >
        <Sparkles className="h-3.5 w-3.5" />
        {focusAtmosphere ? 'Atmosphere on' : 'Focus atmosphere'}
      </button>

      {/* mode switcher */}
      <div className="mb-8 flex justify-center gap-2">
        {MODE_ORDER.map((m) => {
          const p = MODE_PALETTE[m]
          const active = m === mode
          return (
            <button
              key={m}
              type="button"
              onClick={() => onSwitchMode(m)}
              className={cn(
                'rounded-full px-4 py-2 text-xs sm:text-sm font-heading font-semibold transition-all',
                active ? 'text-white shadow-softer scale-105' : 'text-latte-400 bg-white/50 hover:bg-white/80'
              )}
              style={active ? { backgroundColor: p.accent } : undefined}
            >
              {p.emoji} {p.label}
            </button>
          )
        })}
      </div>

      <div className="flex flex-col items-center">
        <ProgressRing progress={progress} size={296} strokeWidth={15} color={palette.accent} trackColor={palette.ringTrack}>
          <div className="flex flex-col items-center">
            <span className="font-heading text-5xl sm:text-6xl font-extrabold tabular-nums text-latte-500 dark:text-cream-50">
              {formatTime(secondsLeft)}
            </span>
            <span className="mt-2 text-sm font-semibold text-latte-400">
              {palette.emoji} {palette.label}
            </span>
          </div>
        </ProgressRing>

        <div className="-mt-14 h-32 w-32 sm:h-36 sm:w-36">
          <Mascot mood={mascotMood} />
        </div>

        <MotivationalMessage mode={mode} status={status} className="mt-2 min-h-[1.5rem]" />

        {currentTaskTitle && (
          <div className="mt-3 flex items-center gap-2 rounded-full bg-white/60 px-4 py-1.5 text-xs font-medium text-latte-500 shadow-softer">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: palette.accent }} />
            Focusing on: <span className="font-semibold">{currentTaskTitle}</span>
          </div>
        )}

        <div className="mt-8 flex items-center gap-3 sm:gap-4">
          <Button variant="icon" size="icon" onClick={onReset} title="Reset">
            <RotateCcw className="h-4 w-4" />
          </Button>

          <Button
            size="lg"
            onClick={status === 'running' ? onPause : onStart}
            className="min-w-[10rem]"
            style={{ backgroundColor: palette.accent }}
          >
            {status === 'running' ? (
              <>
                <Pause className="h-5 w-5" /> Pause
              </>
            ) : (
              <>
                <Play className="h-5 w-5" /> {status === 'paused' ? 'Resume' : 'Start'}
              </>
            )}
          </Button>

          <Button variant="icon" size="icon" onClick={onSkip} title="Skip">
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
