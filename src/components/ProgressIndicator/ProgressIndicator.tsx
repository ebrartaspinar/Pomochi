import { memo, useMemo, useState } from 'react';
import { useTimerStore } from '../../store/timerStore';
import { useSettingsStore } from '../../store/settingsStore';
import { TotalEditor } from './TotalEditor';
import styles from './ProgressIndicator.module.css';

export const ProgressIndicator = memo(function ProgressIndicator() {
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const completedPomodoros = useTimerStore((state) => state.completedPomodoros);
  const totalPomodoros = useTimerStore((state) => state.totalPomodoros);
  const setTotalPomodoros = useTimerStore((state) => state.setTotalPomodoros);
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
      <div
        className={styles.counter}
        onClick={() => setIsEditorOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setIsEditorOpen(true)}
        aria-label="Click to edit total pomodoros"
      >
        <span className={styles.label}>Total:</span>
        <span className={styles.count}>{totalPomodoros}</span>
      </div>

      {isEditorOpen && (
        <TotalEditor
          currentTotal={totalPomodoros}
          onUpdateTotal={setTotalPomodoros}
          onClose={() => setIsEditorOpen(false)}
        />
      )}
    </div>
  );
});
