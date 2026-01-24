import { useEffect, useRef, useCallback } from 'react';
import { useTimerStore } from '../store/timerStore';
import { useSettingsStore } from '../store/settingsStore';

// Timer end sound - preload for instant playback
const timerEndAudio = new Audio('/sounds/timer-terminer-342934.mp3');
timerEndAudio.preload = 'auto';
timerEndAudio.volume = 0.7;
timerEndAudio.load();

export function useTimer() {
  const isRunning = useTimerStore((state) => state.isRunning);
  const timeRemaining = useTimerStore((state) => state.timeRemaining);
  const tick = useTimerStore((state) => state.tick);
  const completeSession = useTimerStore((state) => state.completeSession);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);

  const intervalRef = useRef<number | null>(null);

  const playNotificationSound = useCallback(() => {
    if (!soundEnabled) return;

    timerEndAudio.currentTime = 0;
    timerEndAudio.play().catch(() => {});
  }, [soundEnabled]);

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

  // Handle timer completion
  useEffect(() => {
    if (timeRemaining === 0 && isRunning) {
      playNotificationSound();
      completeSession();

      // Also try to show browser notification
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Poomo Timer', {
          body: 'Time is up! Take a break or start your next session.',
          icon: '/tomato.svg',
        });
      }
    }
  }, [timeRemaining, isRunning, completeSession, playNotificationSound]);

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  return { playNotificationSound };
}
