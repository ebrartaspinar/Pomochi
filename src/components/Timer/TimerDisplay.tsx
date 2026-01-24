import { useTimerStore } from '../../store/timerStore';
import styles from './TimerDisplay.module.css';

export function TimerDisplay() {
  const timeRemaining = useTimerStore((state) => state.timeRemaining);
  const sessionType = useTimerStore((state) => state.sessionType);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  return (
    <div className={`${styles.display} ${styles[sessionType]}`}>
      <span className={styles.time}>
        <span className={styles.digits}>{formatNumber(minutes)}</span>
        <span className={styles.colon}>:</span>
        <span className={styles.digits}>{formatNumber(seconds)}</span>
      </span>
    </div>
  );
}
