import { motion } from 'framer-motion'
import { Clock, Flame, Sparkles, Trophy } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Achievement } from '@/types'

interface WeeklyDay {
  key: string
  label: string
  minutes: number
  pomodoros: number
}

interface StatisticsCardProps {
  todayPomodoros: number
  todayFocusMinutes: number
  streak: number
  totalPomodoros: number
  weeklyStats: WeeklyDay[]
  achievements: (Achievement & { unlocked: boolean; unlockedAt?: string })[]
}

const ICONS = { sparkle: Sparkles, flame: Flame, trophy: Trophy, clock: Clock }

function StatTile({ label, value, emoji }: { label: string; value: string; emoji: string }) {
  return (
    <div className="flex-1 rounded-2xl bg-white/60 px-4 py-3 text-center shadow-softer">
      <p className="text-2xl font-heading font-extrabold text-latte-500">
        {emoji} {value}
      </p>
      <p className="mt-0.5 text-xs font-medium text-latte-300">{label}</p>
    </div>
  )
}

export function StatisticsCard({
  todayPomodoros,
  todayFocusMinutes,
  streak,
  totalPomodoros,
  weeklyStats,
  achievements,
}: StatisticsCardProps) {
  const maxMinutes = Math.max(...weeklyStats.map((d) => d.minutes), 25)

  return (
    <div className="w-full max-w-xl rounded-xl3 border border-white/60 glass p-5 sm:p-6 shadow-softer dark:glass-dark">
      <h3 className="mb-4 font-heading text-lg font-bold text-latte-500 dark:text-cream-50">Your progress 🌿</h3>

      <div className="flex gap-3">
        <StatTile label="Pomodoros today" value={String(todayPomodoros)} emoji="🍅" />
        <StatTile label="Focus minutes" value={String(todayFocusMinutes)} emoji="⏱️" />
        <StatTile label="Day streak" value={String(streak)} emoji="🔥" />
      </div>

      <div className="mt-5">
        <p className="mb-2 text-xs font-semibold text-latte-300">This week</p>
        <div className="flex items-end justify-between gap-2 rounded-2xl bg-white/40 px-3 py-3">
          {weeklyStats.map((day) => (
            <div key={day.key} className="flex flex-1 flex-col items-center gap-1">
              <div className="flex h-16 w-full items-end justify-center">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(6, (day.minutes / maxMinutes) * 100)}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className={cn('w-3 rounded-full', day.minutes > 0 ? 'bg-blush-400' : 'bg-latte-200')}
                />
              </div>
              <span className="text-[10px] font-medium text-latte-300">{day.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-xs font-semibold text-latte-300">Achievements · {totalPomodoros} total pomodoros</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {achievements.map((a) => {
            const Icon = ICONS[a.icon]
            return (
              <motion.div
                key={a.id}
                whileHover={{ scale: 1.04 }}
                title={a.description}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-2xl px-2 py-3 text-center transition-colors',
                  a.unlocked ? 'bg-gradient-to-b from-blush-100 to-lavender-100 shadow-softer' : 'bg-latte-100/50 opacity-50'
                )}
              >
                <Icon className={cn('h-5 w-5', a.unlocked ? 'text-blush-500' : 'text-latte-300')} />
                <span className="text-[10px] font-semibold leading-tight text-latte-500">{a.title}</span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
