import { useTimerStore } from '../../store/timerStore';
import styles from './TimerControls.module.css';

interface TimerControlsProps {
  onButtonClick?: () => void;
}

export function TimerControls({ onButtonClick }: TimerControlsProps) {
  const isRunning = useTimerStore((state) => state.isRunning);
  const sessionType = useTimerStore((state) => state.sessionType);
  const start = useTimerStore((state) => state.start);
  const pause = useTimerStore((state) => state.pause);
  const reset = useTimerStore((state) => state.reset);
  const completeSession = useTimerStore((state) => state.completeSession);

  const handleStart = () => {
    onButtonClick?.();
    if (isRunning) {
      pause();
    } else {
      start();
    }
  };

  const handleReset = () => {
    onButtonClick?.();
    reset();
  };

  const handleSkip = () => {
    onButtonClick?.();
    completeSession();
  };

  return (
    <div className={styles.controls}>
      <button
        className={`${styles.button} ${styles.primary} ${styles[sessionType]}`}
        onClick={handleStart}
        aria-label={isRunning ? 'Pause timer' : 'Start timer'}
      >
        {isRunning ? 'PAUSE' : 'START'}
      </button>
      <button
        className={`${styles.button} ${styles.secondary}`}
        onClick={handleReset}
        aria-label="Reset timer"
      >
        RESET
      </button>
      <button
        className={styles.skip}
        onClick={handleSkip}
        aria-label="Skip to next session"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="none"
        >
          <path d="M4 5V19L13 12L4 5Z" />
          <path d="M13 5V19L22 12L13 5Z" />
        </svg>
      </button>
    </div>
  );
}
