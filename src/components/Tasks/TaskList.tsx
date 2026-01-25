import { memo } from 'react';
import { useTasksStore } from '../../store/tasksStore';
import { TaskItem } from './TaskItem';
import styles from './TaskList.module.css';

export const TaskList = memo(function TaskList() {
  const tasks = useTasksStore((state) => state.tasks);

  if (tasks.length === 0) {
    return (
      <div className={styles.emptyState}>
        <span className={styles.emptyText}>No tasks yet</span>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
});
