import { useEffect, useRef } from 'react';
import { useTimerStore } from '../store/timerStore';
import { useAudio } from './useAudio';
import { notificationService } from '../application/services';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';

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

  // Schedule/cancel native notification when timer starts/stops
  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      notificationService.scheduleTimerNotification(timeRemaining);
    } else {
      notificationService.cancelTimerNotification();
    }
  }, [isRunning]);

  // Sync timer on app resume (native + web)
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) {
      const handleVisibilityChange = () => {
        if (document.visibilityState === 'visible') {
          const state = useTimerStore.getState();
          if (state.isRunning && state.endTime) {
            const remaining = Math.max(0, Math.ceil((state.endTime - Date.now()) / 1000));
            useTimerStore.setState({ timeRemaining: remaining });
            if (remaining <= 0) {
              playTimerEndSound();
              state.completeSession();
              notificationService.showTimerCompleteNotification();
            }
          }
        }
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);
      return () => {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      };
    }

    const listener = App.addListener('appStateChange', ({ isActive }) => {
      if (isActive) {
        const state = useTimerStore.getState();
        if (state.isRunning) {
          state.tick();
          if (state.timeRemaining <= 0) {
            playTimerEndSound();
            state.completeSession();
          }
        }
      }
    });

    return () => {
      listener.then((l) => l.remove());
    };
  }, [isRunning, tick, playTimerEndSound]);

  // Handle timer completion
  useEffect(() => {
    if (timeRemaining === 0 && isRunning) {
      playTimerEndSound();
      completeSession();
      notificationService.cancelTimerNotification();
      notificationService.showTimerCompleteNotification();
    }
  }, [timeRemaining, isRunning, completeSession, playTimerEndSound]);

  // Request notification permission on mount
  useEffect(() => {
    notificationService.requestPermission();
  }, []);
}
