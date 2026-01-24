import type { SessionType, SettingsState } from '../../domain/types';
import { SESSION_DURATION_KEYS } from '../../domain/constants/sessions';
import { minutesToSeconds } from '../../domain/utils/time';

/**
 * Result of calculating next session
 */
export interface NextSessionResult {
  nextSession: SessionType;
  newCompletedPomodoros: number;
  shouldIncrementTotal: boolean;
}

/**
 * TimerService - Centralized timer calculations
 * Eliminates duplicated switch statements for duration calculation
 */
class TimerServiceImpl {
  /**
   * Get duration in seconds for a given session type
   * Replaces duplicated switch statements in timerStore
   */
  getDurationForSession(sessionType: SessionType, settings: SettingsState): number {
    const key = SESSION_DURATION_KEYS[sessionType];
    const durationInMinutes = settings[key];
    return minutesToSeconds(durationInMinutes);
  }

  /**
   * Calculate the next session after current one completes
   */
  calculateNextSession(
    currentSession: SessionType,
    completedPomodoros: number,
    longBreakInterval: number
  ): NextSessionResult {
    if (currentSession === 'pomodoro') {
      const newCompleted = completedPomodoros + 1;
      const isLongBreakTime = newCompleted >= longBreakInterval;

      return {
        nextSession: isLongBreakTime ? 'longBreak' : 'shortBreak',
        newCompletedPomodoros: isLongBreakTime ? 0 : newCompleted,
        shouldIncrementTotal: true,
      };
    }

    // After any break, go back to pomodoro
    return {
      nextSession: 'pomodoro',
      newCompletedPomodoros: completedPomodoros,
      shouldIncrementTotal: false,
    };
  }

  /**
   * Get initial time for timer based on current session type
   */
  getInitialTime(sessionType: SessionType, settings: SettingsState): number {
    return this.getDurationForSession(sessionType, settings);
  }
}

// Singleton instance
export const timerService = new TimerServiceImpl();
