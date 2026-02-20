import { useTimerStore } from '../../store/timerStore';
import { useSettingsStore } from '../../store/settingsStore';

const defaultTimerState = {
  timeRemaining: 1500,
  isRunning: false,
  sessionType: 'pomodoro' as const,
  completedPomodoros: 0,
  totalPomodoros: 0,
  goalCelebrated: false,
  endTime: null,
};

const defaultSettings = {
  pomodoroDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  currentTheme: 'default' as const,
  selectedPet: 'cat' as const,
  selectedWallpaper: 'none' as const,
  soundEnabled: true,
  volume: 0.7,
  autoStart: false,
  transparencyEnabled: false,
  animationsEnabled: true,
};

beforeEach(() => {
  localStorage.clear();
  useSettingsStore.setState(defaultSettings);
  useTimerStore.setState(defaultTimerState);
});

describe('timerStore', () => {
  describe('start', () => {
    it('sets isRunning to true and endTime', () => {
      useTimerStore.getState().start();
      const state = useTimerStore.getState();
      expect(state.isRunning).toBe(true);
      expect(state.endTime).not.toBeNull();
    });
  });

  describe('pause', () => {
    it('sets isRunning to false and clears endTime', () => {
      useTimerStore.getState().start();
      useTimerStore.getState().pause();
      const state = useTimerStore.getState();
      expect(state.isRunning).toBe(false);
      expect(state.endTime).toBeNull();
    });
  });

  describe('reset', () => {
    it('resets timeRemaining to session duration and stops timer', () => {
      useTimerStore.setState({ timeRemaining: 100, isRunning: true });
      useTimerStore.getState().reset();
      const state = useTimerStore.getState();
      expect(state.timeRemaining).toBe(1500);
      expect(state.isRunning).toBe(false);
      expect(state.endTime).toBeNull();
    });
  });

  describe('setSessionType', () => {
    it('switches to shortBreak with correct duration', () => {
      useTimerStore.getState().setSessionType('shortBreak');
      const state = useTimerStore.getState();
      expect(state.sessionType).toBe('shortBreak');
      expect(state.timeRemaining).toBe(300);
      expect(state.isRunning).toBe(false);
    });

    it('switches to longBreak with correct duration', () => {
      useTimerStore.getState().setSessionType('longBreak');
      const state = useTimerStore.getState();
      expect(state.sessionType).toBe('longBreak');
      expect(state.timeRemaining).toBe(900);
    });
  });

  describe('completeSession', () => {
    it('transitions pomodoro to shortBreak', () => {
      useTimerStore.getState().completeSession();
      const state = useTimerStore.getState();
      expect(state.sessionType).toBe('shortBreak');
      expect(state.timeRemaining).toBe(300);
      expect(state.completedPomodoros).toBe(1);
      expect(state.totalPomodoros).toBe(1);
    });

    it('transitions pomodoro to longBreak at interval boundary', () => {
      useTimerStore.setState({ completedPomodoros: 3 });
      useTimerStore.getState().completeSession();
      const state = useTimerStore.getState();
      expect(state.sessionType).toBe('longBreak');
      expect(state.timeRemaining).toBe(900);
      expect(state.completedPomodoros).toBe(0);
      expect(state.totalPomodoros).toBe(1);
      expect(state.goalCelebrated).toBe(true);
    });

    it('transitions shortBreak to pomodoro without incrementing total', () => {
      useTimerStore.setState({ sessionType: 'shortBreak', timeRemaining: 0, totalPomodoros: 2 });
      useTimerStore.getState().completeSession();
      const state = useTimerStore.getState();
      expect(state.sessionType).toBe('pomodoro');
      expect(state.timeRemaining).toBe(1500);
      expect(state.totalPomodoros).toBe(2);
    });

    it('auto-starts next session when autoStart is enabled', () => {
      useSettingsStore.setState({ autoStart: true });
      useTimerStore.getState().completeSession();
      const state = useTimerStore.getState();
      expect(state.isRunning).toBe(true);
      expect(state.endTime).not.toBeNull();
    });

    it('does not auto-start when autoStart is disabled', () => {
      useTimerStore.getState().completeSession();
      const state = useTimerStore.getState();
      expect(state.isRunning).toBe(false);
      expect(state.endTime).toBeNull();
    });

    it('completes full pomodoro cycle (4 pomodoros)', () => {
      // Pomodoro 1 -> short break
      useTimerStore.getState().completeSession();
      expect(useTimerStore.getState().sessionType).toBe('shortBreak');

      // Short break -> pomodoro
      useTimerStore.getState().completeSession();
      expect(useTimerStore.getState().sessionType).toBe('pomodoro');

      // Pomodoro 2 -> short break
      useTimerStore.getState().completeSession();
      expect(useTimerStore.getState().sessionType).toBe('shortBreak');

      // Short break -> pomodoro
      useTimerStore.getState().completeSession();
      expect(useTimerStore.getState().sessionType).toBe('pomodoro');

      // Pomodoro 3 -> short break
      useTimerStore.getState().completeSession();
      expect(useTimerStore.getState().sessionType).toBe('shortBreak');

      // Short break -> pomodoro
      useTimerStore.getState().completeSession();
      expect(useTimerStore.getState().sessionType).toBe('pomodoro');

      // Pomodoro 4 -> LONG break (interval reached)
      useTimerStore.getState().completeSession();
      const state = useTimerStore.getState();
      expect(state.sessionType).toBe('longBreak');
      expect(state.totalPomodoros).toBe(4);
      expect(state.completedPomodoros).toBe(0);
      expect(state.goalCelebrated).toBe(true);
    });
  });

  describe('setTotalPomodoros', () => {
    it('sets total pomodoros', () => {
      useTimerStore.getState().setTotalPomodoros(5);
      expect(useTimerStore.getState().totalPomodoros).toBe(5);
    });

    it('clamps to 0 for negative values', () => {
      useTimerStore.getState().setTotalPomodoros(-1);
      expect(useTimerStore.getState().totalPomodoros).toBe(0);
    });
  });

  describe('dismissCelebration', () => {
    it('clears goalCelebrated flag', () => {
      useTimerStore.setState({ goalCelebrated: true });
      useTimerStore.getState().dismissCelebration();
      expect(useTimerStore.getState().goalCelebrated).toBe(false);
    });
  });
});
