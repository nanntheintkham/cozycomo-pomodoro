import type { ReactNode } from 'react'
import { Minus, Plus, Settings as SettingsIcon } from 'lucide-react'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { ThemeSelector } from '@/components/ThemeSelector'
import { Button } from '@/components/ui/button'
import type { AppSettings } from '@/types'

interface SettingsPanelProps {
  settings: AppSettings
  updateTimerSettings: (patch: Partial<AppSettings['timer']>) => void
  updateSoundSettings: (patch: Partial<AppSettings['sound']>) => void
  updateSettings: (patch: Partial<Omit<AppSettings, 'timer' | 'sound'>>) => void
}

function NumberStepper({
  label,
  value,
  onChange,
  min = 1,
  max = 120,
  suffix = 'min',
}: {
  label: string
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  suffix?: string
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <Label>{label}</Label>
      <div className="flex items-center gap-2 rounded-full bg-white/70 px-2 py-1 shadow-softer">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-14 text-center text-sm font-semibold tabular-nums">
          {value} {suffix}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h4 className="mb-1 mt-6 font-heading text-sm font-bold uppercase tracking-wide text-latte-300 first:mt-0">{children}</h4>
}

export function SettingsPanel({ settings, updateTimerSettings, updateSoundSettings, updateSettings }: SettingsPanelProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="icon" size="icon" title="Settings">
          <SettingsIcon className="h-4 w-4" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetTitle>Settings ⚙️</SheetTitle>

        <SectionTitle>You</SectionTitle>
        <div className="flex items-center justify-between py-2 gap-3">
          <Label>Your name</Label>
          <input
            value={settings.userName}
            onChange={(e) => updateSettings({ userName: e.target.value })}
            placeholder="e.g. Alex"
            maxLength={24}
            className="w-36 rounded-full bg-white/70 px-3 py-1.5 text-sm text-right outline-none ring-1 ring-transparent placeholder:text-latte-300 focus:ring-blush-300"
          />
        </div>

        <SectionTitle>Timer</SectionTitle>
        <NumberStepper
          label="Focus duration"
          value={settings.timer.focusDuration}
          onChange={(v) => updateTimerSettings({ focusDuration: v })}
        />
        <NumberStepper
          label="Short break"
          value={settings.timer.shortBreakDuration}
          onChange={(v) => updateTimerSettings({ shortBreakDuration: v })}
        />
        <NumberStepper
          label="Long break"
          value={settings.timer.longBreakDuration}
          onChange={(v) => updateTimerSettings({ longBreakDuration: v })}
        />
        <NumberStepper
          label="Long break after"
          value={settings.timer.longBreakInterval}
          onChange={(v) => updateTimerSettings({ longBreakInterval: v })}
          min={2}
          max={8}
          suffix="sessions"
        />

        <div className="flex items-center justify-between py-2">
          <Label>Auto-start breaks</Label>
          <Switch
            checked={settings.timer.autoStartBreaks}
            onCheckedChange={(v) => updateTimerSettings({ autoStartBreaks: v })}
          />
        </div>
        <div className="flex items-center justify-between py-2">
          <Label>Auto-start focus</Label>
          <Switch
            checked={settings.timer.autoStartFocus}
            onCheckedChange={(v) => updateTimerSettings({ autoStartFocus: v })}
          />
        </div>

        <SectionTitle>Sound</SectionTitle>
        <div className="flex items-center justify-between py-2">
          <Label>Completion chime</Label>
          <Switch
            checked={settings.sound.soundEnabled}
            onCheckedChange={(v) => updateSoundSettings({ soundEnabled: v })}
          />
        </div>
        <div className="flex items-center justify-between py-2">
          <Label>Ticking while focusing</Label>
          <Switch
            checked={settings.sound.tickingEnabled}
            onCheckedChange={(v) => updateSoundSettings({ tickingEnabled: v })}
          />
        </div>
        <div className="py-2">
          <Label>Volume</Label>
          <Slider
            className="mt-3"
            value={[settings.sound.volume * 100]}
            max={100}
            step={5}
            onValueChange={([v]) => updateSoundSettings({ volume: v / 100 })}
          />
        </div>

        <SectionTitle>General</SectionTitle>
        <div className="flex items-center justify-between py-2">
          <Label>Browser notifications</Label>
          <Switch
            checked={settings.notificationsEnabled}
            onCheckedChange={(v) => {
              updateSettings({ notificationsEnabled: v })
              if (v && 'Notification' in window && Notification.permission === 'default') {
                void Notification.requestPermission()
              }
            }}
          />
        </div>
        <div className="flex items-center justify-between py-2">
          <Label>Dark mode</Label>
          <Switch checked={settings.darkMode} onCheckedChange={(v) => updateSettings({ darkMode: v })} />
        </div>

        <SectionTitle>Theme</SectionTitle>
        <ThemeSelector value={settings.theme} onChange={(theme) => updateSettings({ theme })} />
      </SheetContent>
    </Sheet>
  )
}
