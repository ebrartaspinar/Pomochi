import { useTimerStore } from '../../store/timerStore';
import type { SessionType } from '../../types';
import styles from './SessionTabs.module.css';

const SESSIONS: { type: SessionType; label: string }[] = [
  { type: 'pomodoro', label: 'Pomodoro' },
  { type: 'shortBreak', label: 'Short Break' },
  { type: 'longBreak', label: 'Long Break' },
];

interface SessionTabsProps {
  onTabClick?: () => void;
}

export function SessionTabs({ onTabClick }: SessionTabsProps) {
  const sessionType = useTimerStore((state) => state.sessionType);
  const setSessionType = useTimerStore((state) => state.setSessionType);
  const isRunning = useTimerStore((state) => state.isRunning);

  const handleTabClick = (type: SessionType) => {
    if (!isRunning) {
      onTabClick?.();
      setSessionType(type);
    }
  };

  return (
    <div className={styles.tabs} role="tablist">
      {SESSIONS.map(({ type, label }) => (
        <button
          key={type}
          role="tab"
          aria-selected={sessionType === type}
          className={`${styles.tab} ${sessionType === type ? styles.active : ''} ${styles[type]}`}
          onClick={() => handleTabClick(type)}
          disabled={isRunning}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
