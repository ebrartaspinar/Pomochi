import { memo, useCallback } from 'react';
import { useTasksStore } from '../../store/tasksStore';
import { useAudio } from '../../hooks';
import type { Task } from '../../domain/types';
import styles from './TaskItem.module.css';

interface TaskItemProps {
  task: Task;
}

export const TaskItem = memo(function TaskItem({ task }: TaskItemProps) {
  const toggleTask = useTasksStore((state) => state.toggleTask);
  const removeTask = useTasksStore((state) => state.removeTask);
  const { playClickSound } = useAudio();

  const handleToggle = useCallback(() => {
    playClickSound();
    toggleTask(task.id);
  }, [playClickSound, toggleTask, task.id]);

  const handleRemove = useCallback(() => {
    playClickSound();
    removeTask(task.id);
  }, [playClickSound, removeTask, task.id]);

  return (
    <li className={`${styles.item} ${task.completed ? styles.completed : ''}`}>
      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={task.completed}
          onChange={handleToggle}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <span className={styles.checkmark} />
      </label>
      <span className={styles.title}>{task.title}</span>
      <button
        className={styles.removeButton}
        onClick={handleRemove}
        aria-label={`Remove "${task.title}"`}
      >
        ×
      </button>
    </li>
  );
});
