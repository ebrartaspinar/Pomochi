import { clampDuration, validateDuration, validateVolume } from '../../../domain/utils/validation';

describe('clampDuration', () => {
  it('returns value when within range', () => {
    expect(clampDuration(25, 1, 60)).toBe(25);
  });

  it('clamps to min when below', () => {
    expect(clampDuration(0, 1, 60)).toBe(1);
  });

  it('clamps to max when above', () => {
    expect(clampDuration(100, 1, 60)).toBe(60);
  });

  it('returns min when value equals min', () => {
    expect(clampDuration(1, 1, 60)).toBe(1);
  });

  it('returns max when value equals max', () => {
    expect(clampDuration(60, 1, 60)).toBe(60);
  });
});

describe('validateDuration', () => {
  it('returns parsed number for valid string', () => {
    expect(validateDuration('25', 10)).toBe(25);
  });

  it('returns default for NaN', () => {
    expect(validateDuration('abc', 10)).toBe(10);
  });

  it('returns default for empty string', () => {
    expect(validateDuration('', 10)).toBe(10);
  });

  it('returns default for zero', () => {
    expect(validateDuration('0', 10)).toBe(10);
  });

  it('returns default for negative', () => {
    expect(validateDuration('-5', 10)).toBe(10);
  });

  it('returns valid number for string "1"', () => {
    expect(validateDuration('1', 10)).toBe(1);
  });
});

describe('validateVolume', () => {
  it('returns value when within 0-1', () => {
    expect(validateVolume(0.5)).toBe(0.5);
  });

  it('clamps to 0 when negative', () => {
    expect(validateVolume(-0.5)).toBe(0);
  });

  it('clamps to 1 when above 1', () => {
    expect(validateVolume(1.5)).toBe(1);
  });

  it('returns 0 for 0', () => {
    expect(validateVolume(0)).toBe(0);
  });

  it('returns 1 for 1', () => {
    expect(validateVolume(1)).toBe(1);
  });
});
