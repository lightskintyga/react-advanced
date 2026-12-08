import { TaskCard, type Task } from 'entities/task'
import { FilterButton } from 'shared/ui/FilterButton'
import { useTasks } from '../model/useTasks'
import type { Filter } from '../model/useTasks'
import styles from './TaskList.module.css'

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'completed', label: 'Выполненные' },
  { value: 'incomplete', label: 'В работе' },
]

export const TaskList = ({ initialTasks }: { initialTasks: Task[] }) => {
  const { tasks, filter, setFilter, removeTask } = useTasks(initialTasks)

  return (
    <section className={styles.taskList}>
      <div className={styles.filters}>
        {FILTERS.map(({ value, label }) => (
          <FilterButton
            key={value}
            active={value === filter}
            onClick={() => setFilter(value)}
          >
            {label}
          </FilterButton>
        ))}
      </div>

      <ul className={styles.list}>
        {tasks.map((task) => (
          <li key={task.id} className={styles.item}>
            <TaskCard task={task} />
            <button
              type="button"
              className={styles.removeButton}
              onClick={() => removeTask(task.id)}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p className={styles.empty}>Задач нет</p>}
    </section>
  )
}
