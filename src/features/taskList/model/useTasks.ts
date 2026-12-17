import { useCallback, useMemo, useState } from 'react'
import type { Task } from 'entities/task'

export type Filter = 'all' | 'completed' | 'incomplete'

export const useTasks = (initial: Task[]) => {
  const [tasks, setTasks] = useState(initial)
  const [filter, setFilter] = useState<Filter>('all')

  const filteredTasks = useMemo(() => {
    if (filter === 'all') return tasks
    const isCompleted = filter === 'completed'
    return tasks.filter((task) => task.completed === isCompleted)
  }, [tasks, filter])

  const removeTask = useCallback(
    (id: string) => setTasks((prev) => prev.filter((task) => task.id !== id)),
    [],
  )

  return { tasks: filteredTasks, filter, setFilter, removeTask }
}
