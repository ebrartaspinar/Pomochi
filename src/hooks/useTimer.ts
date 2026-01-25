import { useEffect, useRef } from 'react';
import { useTimerStore } from '../store/timerStore';
import { useAudio } from './useAudio';
import { notificationService } from '../application/services';

/**
 * Custom hook for timer functionality
 * Manages timer intervals and completion handling
 */
export function useTimer() {
  const isRunning = useTimerStore((state) => state.isRunning);
  const timeRemaining = useTimerStore((state) => state.timeRemaining);
  const tick = useTimerStore((state) => state.tick);
  const completeSession = useTimerStore((state) => state.completeSession);

  const { playTimerEndSound } = useAudio();
  const intervalRef = useRef<number | null>(null);

  // Handle timer tick
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        tick();
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, tick]);

  // Sync timer when tab becomes visible (handles browser throttling)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && isRunning) {
        tick(); // Immediately update time when tab becomes visible
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isRunning, tick]);

  // Handle timer completion
  useEffect(() => {
    if (timeRemaining === 0 && isRunning) {
      playTimerEndSound();
      completeSession();
      notificationService.showTimerCompleteNotification();
    }
  }, [timeRemaining, isRunning, completeSession, playTimerEndSound]);

  // Request notification permission on mount
  useEffect(() => {
    notificationService.requestPermission();
  }, []);
}
