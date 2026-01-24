import { create } from 'zustand';
import type { TimerState, TimerActions, SessionType } from '../types';
import { useSettingsStore } from './settingsStore';

const getInitialTime = (): number => {
  const settings = useSettingsStore.getState();
  return settings.pomodoroDuration * 60;
};

const getDurationForSession = (sessionType: SessionType): number => {
  const settings = useSettingsStore.getState();
  switch (sessionType) {
    case 'pomodoro':
      return settings.pomodoroDuration * 60;
    case 'shortBreak':
      return settings.shortBreakDuration * 60;
    case 'longBreak':
      return settings.longBreakDuration * 60;
  }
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

    let duration: number;
    switch (sessionType) {
      case 'pomodoro':
        duration = settings.pomodoroDuration;
        break;
      case 'shortBreak':
        duration = settings.shortBreakDuration;
        break;
      case 'longBreak':
        duration = settings.longBreakDuration;
        break;
    }

    set({
      timeRemaining: duration * 60,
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

    let duration: number;
    switch (type) {
      case 'pomodoro':
        duration = settings.pomodoroDuration;
        break;
      case 'shortBreak':
        duration = settings.shortBreakDuration;
        break;
      case 'longBreak':
        duration = settings.longBreakDuration;
        break;
    }

    set({
      sessionType: type,
      timeRemaining: duration * 60,
      isRunning: false,
    });
  },

  completeSession: () => {
    const { sessionType, completedPomodoros } = get();
    const settings = useSettingsStore.getState();

    if (sessionType === 'pomodoro') {
      const newCompletedPomodoros = completedPomodoros + 1;
      const isLongBreakTime = newCompletedPomodoros >= settings.longBreakInterval;

      set({
        completedPomodoros: isLongBreakTime ? 0 : newCompletedPomodoros,
        totalPomodoros: get().totalPomodoros + 1,
        sessionType: isLongBreakTime ? 'longBreak' : 'shortBreak',
        timeRemaining: isLongBreakTime
          ? settings.longBreakDuration * 60
          : settings.shortBreakDuration * 60,
        isRunning: settings.autoStart,
      });
    } else {
      set({
        sessionType: 'pomodoro',
        timeRemaining: settings.pomodoroDuration * 60,
        isRunning: settings.autoStart,
      });
    }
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
  let newDuration = 0;

  if (sessionType === 'pomodoro' && state.pomodoroDuration !== prevState.pomodoroDuration) {
    durationChanged = true;
    newDuration = state.pomodoroDuration * 60;
  } else if (sessionType === 'shortBreak' && state.shortBreakDuration !== prevState.shortBreakDuration) {
    durationChanged = true;
    newDuration = state.shortBreakDuration * 60;
  } else if (sessionType === 'longBreak' && state.longBreakDuration !== prevState.longBreakDuration) {
    durationChanged = true;
    newDuration = state.longBreakDuration * 60;
  }

  if (durationChanged) {
    useTimerStore.setState({ timeRemaining: newDuration });
  }
});
