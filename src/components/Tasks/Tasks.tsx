import { memo } from 'react';
import { TaskInput } from './TaskInput';
import { TaskList } from './TaskList';
import styles from './Tasks.module.css';

export const Tasks = memo(function Tasks() {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Tasks</h2>
      <TaskInput />
      <TaskList />
    </div>
  );
});
