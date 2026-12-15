import { useState } from 'react'
import type { Task } from 'entities/task'

export type Filter = 'all' | 'completed' | 'incomplete'

export const useTasks = (initial: Task[]) => {
  const [tasks, setTasks] = useState(initial)
  const [filter, setFilter] = useState<Filter>('all')

  const filteredTasks =
    filter === 'all'
      ? tasks
      : tasks.filter((task) => task.completed === (filter === 'completed'))

  const removeTask = (id: string) =>
    setTasks((prev) => prev.filter((task) => task.id !== id))

  return { tasks: filteredTasks, filter, setFilter, removeTask }
}
