import type { SessionType, SettingsState } from '../../domain/types';
import { SESSION_DURATION_KEYS } from '../../domain/constants/sessions';
import { minutesToSeconds } from '../../domain/utils/time';

/**
 * Result of calculating the next session transition.
 * Contains the next session type, updated pomodoro count, and whether to increment the total.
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
   * Get duration in seconds for a given session type.
   * @param sessionType - The type of timer session ('pomodoro' | 'shortBreak' | 'longBreak').
   * @param settings - The current application settings containing duration values in minutes.
   * @returns Duration in seconds.
   */
  getDurationForSession(sessionType: SessionType, settings: SettingsState): number {
    const key = SESSION_DURATION_KEYS[sessionType];
    const durationInMinutes = settings[key];
    return minutesToSeconds(durationInMinutes);
  }

  /**
   * Calculate the next session after the current one completes.
   * Implements the pomodoro cycle: work -> short break -> ... -> long break -> work.
   * @param currentSession - The session type that just completed.
   * @param completedPomodoros - Number of pomodoros completed in the current cycle.
   * @param longBreakInterval - Number of pomodoros before triggering a long break.
   * @returns Object containing the next session type, updated count, and whether to increment total.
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
   * Get initial time for timer based on current session type.
   * @param sessionType - The session type to get the initial time for.
   * @param settings - The current application settings.
   * @returns Duration in seconds.
   */
  getInitialTime(sessionType: SessionType, settings: SettingsState): number {
    return this.getDurationForSession(sessionType, settings);
  }
}

// Singleton instance
export const timerService = new TimerServiceImpl();
