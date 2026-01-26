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
  goalCelebrated: false,
  endTime: null,

  start: () => {
    const { timeRemaining } = get();
    const endTime = Date.now() + timeRemaining * 1000;
    set({ isRunning: true, endTime });
  },

  pause: () => {
    const { endTime } = get();
    if (endTime) {
      const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      set({ isRunning: false, endTime: null, timeRemaining: remaining });
    } else {
      set({ isRunning: false });
    }
  },

  reset: () => {
    const { sessionType } = get();
    const settings = useSettingsStore.getState();
    const duration = timerService.getDurationForSession(sessionType, settings);

    set({
      timeRemaining: duration,
      isRunning: false,
      endTime: null,
    });
  },

  tick: () => {
    const { endTime, isRunning } = get();
    if (isRunning && endTime) {
      const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      set({ timeRemaining: remaining });
    }
  },

  setSessionType: (type: SessionType) => {
    const settings = useSettingsStore.getState();
    const duration = timerService.getDurationForSession(type, settings);

    set({
      sessionType: type,
      timeRemaining: duration,
      isRunning: false,
      endTime: null,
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

    // Calculate endTime if autoStart is enabled
    const newEndTime = settings.autoStart ? Date.now() + newDuration * 1000 : null;

    // Check if long break cycle completed (triggers celebration)
    const isLongBreakTriggered = sessionType === 'pomodoro' && result.nextSession === 'longBreak';

    set({
      completedPomodoros: result.newCompletedPomodoros,
      totalPomodoros: result.shouldIncrementTotal ? totalPomodoros + 1 : totalPomodoros,
      sessionType: result.nextSession,
      timeRemaining: newDuration,
      isRunning: settings.autoStart,
      endTime: newEndTime,
      goalCelebrated: isLongBreakTriggered ? true : get().goalCelebrated,
    });
  },

  setTimeRemaining: (time: number) => set({ timeRemaining: time }),

  setTotalPomodoros: (count: number) => set({ totalPomodoros: Math.max(0, count) }),

  markGoalCelebrated: () => set({ goalCelebrated: true }),

  dismissCelebration: () => set({ goalCelebrated: false }),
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
    useTimerStore.setState({ timeRemaining: newDuration, endTime: null });
  }
});
