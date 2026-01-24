import { memo, useMemo } from 'react';
import { useTimerStore } from '../../store/timerStore';
import { useSettingsStore } from '../../store/settingsStore';
import styles from './ProgressIndicator.module.css';

export const ProgressIndicator = memo(function ProgressIndicator() {
  const completedPomodoros = useTimerStore((state) => state.completedPomodoros);
  const totalPomodoros = useTimerStore((state) => state.totalPomodoros);
  const longBreakInterval = useSettingsStore((state) => state.longBreakInterval);

  // Memoize array creation to prevent recreation on every render
  const dots = useMemo(
    () => Array.from({ length: longBreakInterval }, (_, i) => i),
    [longBreakInterval]
  );

  return (
    <div className={styles.container}>
      <div className={styles.dots}>
        {dots.map((index) => (
          <div
            key={index}
            className={`${styles.dot} ${index < completedPomodoros ? styles.filled : ''}`}
            aria-label={`Pomodoro ${index + 1} ${index < completedPomodoros ? 'completed' : 'pending'}`}
          />
        ))}
      </div>
      <div className={styles.counter}>
        <span className={styles.label}>Total:</span>
        <span className={styles.count}>{totalPomodoros}</span>
      </div>
    </div>
  );
});
