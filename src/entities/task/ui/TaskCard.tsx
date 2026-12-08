import type { Task } from '../model/types'
import styles from './TaskCard.module.css'

export const TaskCard = ({ task }: { task: Task }) => (
  <article
    className={
      task.completed ? `${styles.card} ${styles.completed}` : styles.card
    }
  >
    <h3 className={styles.title}>{task.title}</h3>
    <span
      className={`${styles.status} ${
        task.completed ? styles.statusDone : styles.statusPending
      }`}
    >
      {task.completed ? 'Выполнено' : 'В работе'}
    </span>
  </article>
)
