import { create } from 'zustand';
import type { TimerState, TimerActions, SessionType } from '../domain/types';
import { timerService } from '../application/services';
import { useSettingsStore } from './settingsStore';

const getInitialTime = (): number => {
  const settings = useSettingsStore.getState();
  return timerService.getDurationForSession('pomodoro', settings);
};

export const useTimerStore = create<TimerState & TimerActions>((set, get) => ({
  timeRemaining: getInitialTime(),
  isRunning: false,
  sessionType: 'pomodoro',
  completedPomodoros: 0,
  totalPomodoros: 0,

  start: () => set({ isRunning: true }),

  pause: () => set({ isRunning: false }),

  reset: () => {
    const { sessionType } = get();
    const settings = useSettingsStore.getState();
    const duration = timerService.getDurationForSession(sessionType, settings);

    set({
      timeRemaining: duration,
      isRunning: false,
    });
  },

  tick: () => {
    const { timeRemaining, isRunning } = get();
    if (isRunning && timeRemaining > 0) {
      set({ timeRemaining: timeRemaining - 1 });
    }
  },

  setSessionType: (type: SessionType) => {
    const settings = useSettingsStore.getState();
    const duration = timerService.getDurationForSession(type, settings);

    set({
      sessionType: type,
      timeRemaining: duration,
      isRunning: false,
    });
  },

  completeSession: () => {
    const { sessionType, completedPomodoros, totalPomodoros } = get();
    const settings = useSettingsStore.getState();

    const result = timerService.calculateNextSession(
      sessionType,
      completedPomodoros,
      settings.longBreakInterval
    );

    const newDuration = timerService.getDurationForSession(result.nextSession, settings);

    set({
      completedPomodoros: result.newCompletedPomodoros,
      totalPomodoros: result.shouldIncrementTotal ? totalPomodoros + 1 : totalPomodoros,
      sessionType: result.nextSession,
      timeRemaining: newDuration,
      isRunning: settings.autoStart,
    });
  },

  setTimeRemaining: (time: number) => set({ timeRemaining: time }),
}));

// Subscribe to settings changes and update timer when not running
useSettingsStore.subscribe((state, prevState) => {
  const timerState = useTimerStore.getState();

  // Only update if timer is not running
  if (timerState.isRunning) return;

  const { sessionType } = timerState;

  // Check if the relevant duration changed
  let durationChanged = false;

  if (sessionType === 'pomodoro' && state.pomodoroDuration !== prevState.pomodoroDuration) {
    durationChanged = true;
  } else if (sessionType === 'shortBreak' && state.shortBreakDuration !== prevState.shortBreakDuration) {
    durationChanged = true;
  } else if (sessionType === 'longBreak' && state.longBreakDuration !== prevState.longBreakDuration) {
    durationChanged = true;
  }

  if (durationChanged) {
    const newDuration = timerService.getDurationForSession(sessionType, state);
    useTimerStore.setState({ timeRemaining: newDuration });
  }
});
