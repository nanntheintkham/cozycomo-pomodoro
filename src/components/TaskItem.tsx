import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Pencil, Trash2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Task } from '@/types'

interface TaskItemProps {
  task: Task
  isSelected: boolean
  onSelect: () => void
  onToggleComplete: () => void
  onDelete: () => void
  onEdit: (title: string) => void
}

export function TaskItem({ task, isSelected, onSelect, onToggleComplete, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)

  function saveEdit() {
    const trimmed = draft.trim()
    if (trimmed) onEdit(trimmed)
    setIsEditing(false)
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -12 }}
      className={cn(
        'group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors',
        isSelected ? 'bg-blush-100/80 ring-2 ring-blush-300' : 'bg-white/50 hover:bg-white/80'
      )}
    >
      <button
        type="button"
        onClick={onToggleComplete}
        className={cn(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
          task.completed ? 'border-sage-400 bg-sage-400 text-white' : 'border-latte-300 hover:border-sage-400'
        )}
      >
        {task.completed && <Check className="h-3.5 w-3.5" />}
      </button>

      {isEditing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') saveEdit()
            if (e.key === 'Escape') setIsEditing(false)
          }}
          className="flex-1 rounded-lg bg-white/80 px-2 py-1 text-sm outline-none ring-1 ring-blush-300"
        />
      ) : (
        <button type="button" onClick={onSelect} className="flex-1 text-left">
          <p className={cn('text-sm font-medium', task.completed ? 'text-latte-300 line-through' : 'text-latte-500')}>
            {task.title}
          </p>
          {task.estimatedPomodoros > 0 && (
            <p className="text-xs text-latte-300">
              {'🍅'.repeat(Math.min(task.completedPomodoros, 4))}
              {task.completedPomodoros > 4 && ` +${task.completedPomodoros - 4}`}
              {task.completedPomodoros === 0 && `${task.estimatedPomodoros} pomodoro${task.estimatedPomodoros > 1 ? 's' : ''} planned`}
            </p>
          )}
        </button>
      )}

      <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        {isEditing ? (
          <button type="button" onClick={saveEdit} className="rounded-full p-1.5 hover:bg-white">
            <Check className="h-3.5 w-3.5 text-sage-500" />
          </button>
        ) : (
          <button type="button" onClick={() => setIsEditing(true)} className="rounded-full p-1.5 hover:bg-white">
            <Pencil className="h-3.5 w-3.5 text-latte-400" />
          </button>
        )}
        <button type="button" onClick={onDelete} className="rounded-full p-1.5 hover:bg-white">
          <Trash2 className="h-3.5 w-3.5 text-blush-400" />
        </button>
        {isEditing && (
          <button type="button" onClick={() => setIsEditing(false)} className="rounded-full p-1.5 hover:bg-white">
            <X className="h-3.5 w-3.5 text-latte-400" />
          </button>
        )}
      </div>
    </motion.li>
  )
}
