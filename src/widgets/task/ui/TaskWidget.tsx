import { TaskList } from 'features/taskList'
import { INITIAL_TASKS } from '../model/initialTasks'
import styles from './TaskWidget.module.css'

export const TaskWidget = () => (
  <section className={styles.widget}>
    <TaskList initialTasks={INITIAL_TASKS} />
  </section>
)
