import { TaskList } from 'features/taskList';
import styles from './TaskWidget.module.css';

export const TaskWidget = () => (
  <section className={styles.widget}>
    <TaskList />
  </section>
);
