import { TaskWidget } from 'widgets/task';
import styles from './TaskPage.module.css';

export const TaskPage = () => (
  <main className={styles.page}>
    <h1>Мои задачи</h1>
    <TaskWidget />
  </main>
);
