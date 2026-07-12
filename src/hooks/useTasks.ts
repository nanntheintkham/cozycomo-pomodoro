import { useLocalStorage } from '@/hooks/useLocalStorage'
import type { Task } from '@/types'

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('cozycomo:tasks', [])
  const [currentTaskId, setCurrentTaskId] = useLocalStorage<string | null>('cozycomo:currentTaskId', null)

  function addTask(title: string, estimatedPomodoros = 1) {
    const task: Task = {
      id: createId(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      estimatedPomodoros,
      completedPomodoros: 0,
    }
    setTasks((prev) => [task, ...prev])
    if (!currentTaskId) setCurrentTaskId(task.id)
    return task
  }

  function editTask(id: string, patch: Partial<Pick<Task, 'title' | 'notes' | 'estimatedPomodoros'>>) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)))
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    if (currentTaskId === id) setCurrentTaskId(null)
  }

  function toggleComplete(id: string) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : undefined }
          : t
      )
    )
  }

  function selectTask(id: string | null) {
    setCurrentTaskId(id)
  }

  function incrementTaskPomodoro(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completedPomodoros: t.completedPomodoros + 1 } : t)))
  }

  const currentTask = tasks.find((t) => t.id === currentTaskId) ?? null
  const activeTasks = tasks.filter((t) => !t.completed)

  return {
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
  }
}
