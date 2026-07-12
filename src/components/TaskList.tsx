import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { TaskItem } from '@/components/TaskItem'
import { Button } from '@/components/ui/button'
import type { Task } from '@/types'

interface TaskListProps {
  tasks: Task[]
  currentTaskId: string | null
  onAdd: (title: string) => void
  onSelect: (id: string) => void
  onToggleComplete: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string) => void
}

export function TaskList({ tasks, currentTaskId, onAdd, onSelect, onToggleComplete, onDelete, onEdit }: TaskListProps) {
  const [draft, setDraft] = useState('')

  function handleAdd() {
    const trimmed = draft.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setDraft('')
  }

  return (
    <div className="w-full max-w-xl rounded-xl3 border border-white/60 glass p-5 sm:p-6 shadow-softer dark:glass-dark">
      <h3 className="mb-4 font-heading text-lg font-bold text-latte-500 dark:text-cream-50">Today's tasks 📝</h3>

      <div className="mb-4 flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Add a little task..."
          className="flex-1 rounded-full bg-white/70 px-4 py-2.5 text-sm outline-none ring-1 ring-transparent placeholder:text-latte-300 focus:ring-blush-300"
        />
        <Button size="icon" onClick={handleAdd} title="Add task">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {tasks.length === 0 ? (
        <p className="py-6 text-center text-sm text-latte-300">No tasks yet — add one to focus on 🌱</p>
      ) : (
        <ul className="max-h-72 space-y-2 overflow-y-auto scrollbar-cute pr-1">
          <AnimatePresence initial={false}>
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                isSelected={task.id === currentTaskId}
                onSelect={() => onSelect(task.id)}
                onToggleComplete={() => onToggleComplete(task.id)}
                onDelete={() => onDelete(task.id)}
                onEdit={(title) => onEdit(task.id, title)}
              />
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  )
}
