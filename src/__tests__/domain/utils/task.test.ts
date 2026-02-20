import { generateTaskId, validateTaskTitle, TASK_LIMITS } from '../../../domain/utils/task';

describe('generateTaskId', () => {
  it('returns a non-empty string', () => {
    expect(generateTaskId()).toBeTruthy();
  });

  it('returns unique values on successive calls', () => {
    const id1 = generateTaskId();
    const id2 = generateTaskId();
    expect(id1).not.toBe(id2);
  });

  it('contains a hyphen separator', () => {
    expect(generateTaskId()).toContain('-');
  });
});

describe('validateTaskTitle', () => {
  it('returns true for a valid title', () => {
    expect(validateTaskTitle('Study')).toBe(true);
  });

  it('returns false for empty string', () => {
    expect(validateTaskTitle('')).toBe(false);
  });

  it('returns false for whitespace-only string', () => {
    expect(validateTaskTitle('   ')).toBe(false);
  });

  it('returns false for title exceeding max length', () => {
    const longTitle = 'a'.repeat(TASK_LIMITS.maxTitleLength + 1);
    expect(validateTaskTitle(longTitle)).toBe(false);
  });

  it('returns true for title at max length', () => {
    const maxTitle = 'a'.repeat(TASK_LIMITS.maxTitleLength);
    expect(validateTaskTitle(maxTitle)).toBe(true);
  });

  it('returns true for single character', () => {
    expect(validateTaskTitle('a')).toBe(true);
  });
});
