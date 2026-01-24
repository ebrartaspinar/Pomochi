/**
 * Clamps a value between min and max
 */
export function clampDuration(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Validates a duration string input and returns a valid number
 */
export function validateDuration(value: string, defaultValue: number): number {
  const num = parseInt(value, 10);
  if (isNaN(num) || num < 1) {
    return defaultValue;
  }
  return num;
}

/**
 * Validates volume value (0-1 range)
 */
export function validateVolume(volume: number): number {
  return Math.max(0, Math.min(1, volume));
}
