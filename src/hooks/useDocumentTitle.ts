import { useEffect } from 'react';
import { useTimerStore } from '../store/timerStore';
import { formatTime } from '../domain/utils/time';

export function useDocumentTitle() {
  const timeRemaining = useTimerStore((state) => state.timeRemaining);
  const isRunning = useTimerStore((state) => state.isRunning);
  const sessionType = useTimerStore((state) => state.sessionType);

  useEffect(() => {
    if (isRunning) {
      const { minutes, seconds } = formatTime(timeRemaining);
      const sessionLabel = sessionType === 'pomodoro' ? 'Focus'
        : sessionType === 'shortBreak' ? 'Break' : 'Long Break';
      document.title = `${minutes}:${seconds} - ${sessionLabel}`;
    } else {
      document.title = 'Pomochi';
    }

    return () => {
      document.title = 'Pomochi';
    };
  }, [timeRemaining, isRunning, sessionType]);
}
