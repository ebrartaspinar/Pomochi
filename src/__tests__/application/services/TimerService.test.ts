import { timerService } from '../../../application/services/TimerService';
import type { SettingsState } from '../../../domain/types';

const mockSettings: SettingsState = {
  pomodoroDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  currentTheme: 'default',
  selectedPet: 'cat',
  selectedWallpaper: 'none',
  soundEnabled: true,
  volume: 0.7,
  autoStart: false,
  transparencyEnabled: false,
  animationsEnabled: true,
};

describe('TimerService.getDurationForSession', () => {
  it('returns pomodoro duration in seconds', () => {
    expect(timerService.getDurationForSession('pomodoro', mockSettings)).toBe(1500);
  });

  it('returns short break duration in seconds', () => {
    expect(timerService.getDurationForSession('shortBreak', mockSettings)).toBe(300);
  });

  it('returns long break duration in seconds', () => {
    expect(timerService.getDurationForSession('longBreak', mockSettings)).toBe(900);
  });

  it('uses custom durations from settings', () => {
    const custom = { ...mockSettings, pomodoroDuration: 50 };
    expect(timerService.getDurationForSession('pomodoro', custom)).toBe(3000);
  });
});

describe('TimerService.calculateNextSession', () => {
  it('transitions pomodoro to shortBreak when not at interval', () => {
    const result = timerService.calculateNextSession('pomodoro', 1, 4);
    expect(result.nextSession).toBe('shortBreak');
    expect(result.newCompletedPomodoros).toBe(2);
    expect(result.shouldIncrementTotal).toBe(true);
  });

  it('transitions pomodoro to longBreak at interval', () => {
    const result = timerService.calculateNextSession('pomodoro', 3, 4);
    expect(result.nextSession).toBe('longBreak');
    expect(result.newCompletedPomodoros).toBe(0);
    expect(result.shouldIncrementTotal).toBe(true);
  });

  it('transitions shortBreak back to pomodoro', () => {
    const result = timerService.calculateNextSession('shortBreak', 2, 4);
    expect(result.nextSession).toBe('pomodoro');
    expect(result.newCompletedPomodoros).toBe(2);
    expect(result.shouldIncrementTotal).toBe(false);
  });

  it('transitions longBreak back to pomodoro', () => {
    const result = timerService.calculateNextSession('longBreak', 0, 4);
    expect(result.nextSession).toBe('pomodoro');
    expect(result.newCompletedPomodoros).toBe(0);
    expect(result.shouldIncrementTotal).toBe(false);
  });

  it('transitions to longBreak when interval is 1', () => {
    const result = timerService.calculateNextSession('pomodoro', 0, 1);
    expect(result.nextSession).toBe('longBreak');
    expect(result.newCompletedPomodoros).toBe(0);
  });
});

describe('TimerService.getInitialTime', () => {
  it('returns same value as getDurationForSession', () => {
    expect(timerService.getInitialTime('pomodoro', mockSettings)).toBe(1500);
    expect(timerService.getInitialTime('shortBreak', mockSettings)).toBe(300);
    expect(timerService.getInitialTime('longBreak', mockSettings)).toBe(900);
  });
});
