export const TASK_LIMITS = {
  maxTasks: 50,
  minTitleLength: 1,
  maxTitleLength: 100,
} as const;

export function generateTaskId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function validateTaskTitle(title: string): boolean {
  const trimmed = title.trim();
  return trimmed.length >= TASK_LIMITS.minTitleLength &&
         trimmed.length <= TASK_LIMITS.maxTitleLength;
}
