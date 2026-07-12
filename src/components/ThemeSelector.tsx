import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { THEMES } from '@/lib/themes'
import { cn } from '@/lib/utils'
import type { ThemeId } from '@/types'

interface ThemeSelectorProps {
  value: ThemeId
  onChange: (theme: ThemeId) => void
}

export function ThemeSelector({ value, onChange }: ThemeSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Object.values(THEMES).map((theme) => {
        const active = theme.id === value
        return (
          <motion.button
            key={theme.id}
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onChange(theme.id)}
            className={cn(
              'relative overflow-hidden rounded-2xl p-3 text-left shadow-softer transition-shadow',
              active && 'ring-2 ring-blush-400'
            )}
            style={{
              background: `linear-gradient(135deg, ${theme.light.bgFrom}, ${theme.light.bgVia}, ${theme.light.bgTo})`,
            }}
          >
            {active && (
              <span className="absolute right-2 top-2 rounded-full bg-white/80 p-1">
                <Check className="h-3 w-3 text-blush-500" />
              </span>
            )}
            <span className="block text-xl">{theme.emoji}</span>
            <span className="mt-1 block text-sm font-heading font-bold" style={{ color: theme.light.text }}>
              {theme.label}
            </span>
            <span className="block text-[11px]" style={{ color: theme.light.subtext }}>
              {theme.description}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
