/**
 * Formats a number with leading zero if needed
 */
export function formatNumber(num: number): string {
  return num.toString().padStart(2, '0');
}

/**
 * Formats total seconds into minutes and seconds strings
 */
export function formatTime(totalSeconds: number): { minutes: string; seconds: string } {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return {
    minutes: formatNumber(minutes),
    seconds: formatNumber(seconds),
  };
}

/**
 * Converts minutes to seconds
 */
export function minutesToSeconds(minutes: number): number {
  return minutes * 60;
}

/**
 * Converts seconds to minutes
 */
export function secondsToMinutes(seconds: number): number {
  return Math.floor(seconds / 60);
}
