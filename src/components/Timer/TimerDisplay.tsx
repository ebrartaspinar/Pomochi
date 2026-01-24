import { memo } from 'react';
import { useTimerStore } from '../../store/timerStore';
import { formatTime } from '../../domain/utils/time';
import styles from './TimerDisplay.module.css';

export const TimerDisplay = memo(function TimerDisplay() {
  const timeRemaining = useTimerStore((state) => state.timeRemaining);
  const sessionType = useTimerStore((state) => state.sessionType);

  const { minutes, seconds } = formatTime(timeRemaining);

  return (
    <div className={`${styles.display} ${styles[sessionType]}`}>
      <span className={styles.time}>
        <span className={styles.digits}>{minutes}</span>
        <span className={styles.colon}>:</span>
        <span className={styles.digits}>{seconds}</span>
      </span>
    </div>
  );
});
