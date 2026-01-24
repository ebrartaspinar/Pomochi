/**
 * Calculates if pet should be in happy state
 * Pet is happy when timer just completed (timeRemaining is 0 and not running)
 */
export function calculatePetHappiness(timeRemaining: number, isRunning: boolean): boolean {
  return timeRemaining === 0 && !isRunning;
}
