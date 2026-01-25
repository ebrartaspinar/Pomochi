import { memo, useState, useCallback } from 'react';
import { useTasksStore } from '../../store/tasksStore';
import { useAudio } from '../../hooks';
import styles from './TaskInput.module.css';

export const TaskInput = memo(function TaskInput() {
  const [inputValue, setInputValue] = useState('');
  const addTask = useTasksStore((state) => state.addTask);
  const { playClickSound } = useAudio();

  const handleSubmit = useCallback(() => {
    if (inputValue.trim()) {
      playClickSound();
      addTask(inputValue);
      setInputValue('');
    }
  }, [inputValue, addTask, playClickSound]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  return (
    <div className={styles.inputContainer}>
      <input
        type="text"
        className={styles.input}
        placeholder="Add a task..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-label="Task input"
      />
      <button
        className={styles.addButton}
        onClick={handleSubmit}
        aria-label="Add task"
      >
        +
      </button>
    </div>
  );
});
