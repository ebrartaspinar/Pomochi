import type { SessionType, SessionConfig, SettingsState } from '../types';

// Duration key mapping - eliminates switch statements
export const SESSION_DURATION_KEYS: Record<SessionType, keyof Pick<SettingsState, 'pomodoroDuration' | 'shortBreakDuration' | 'longBreakDuration'>> = {
  pomodoro: 'pomodoroDuration',
  shortBreak: 'shortBreakDuration',
  longBreak: 'longBreakDuration',
};

// Session configurations
export const SESSIONS: SessionConfig[] = [
  { type: 'pomodoro', label: 'Pomodoro' },
  { type: 'shortBreak', label: 'Short Break' },
  { type: 'longBreak', label: 'Long Break' },
];

// Default durations in minutes
export const DEFAULT_DURATIONS = {
  pomodoro: 25,
  shortBreak: 5,
  longBreak: 15,
  longBreakInterval: 4,
} as const;

// Duration limits
export const DURATION_LIMITS = {
  pomodoro: { min: 1, max: 60 },
  shortBreak: { min: 1, max: 30 },
  longBreak: { min: 1, max: 60 },
  interval: { min: 1, max: 10 },
} as const;
