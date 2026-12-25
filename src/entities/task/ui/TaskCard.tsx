import { memo } from 'react';
import type { Task } from '../model/types';
import styles from './TaskCard.module.css';

interface TaskCardProps {
  task: Task;
  onRemove: (id: number) => void;
}

export const TaskCard = memo(function TaskCard({
  task,
  onRemove,
}: TaskCardProps) {
  return (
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
      <button
        type="button"
        className={styles.removeButton}
        onClick={() => onRemove(task.id)}
      >
        Удалить
      </button>
    </article>
  );
});
