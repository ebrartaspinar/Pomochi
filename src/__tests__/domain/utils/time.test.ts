import { formatNumber, formatTime, minutesToSeconds, secondsToMinutes } from '../../../domain/utils/time';

describe('formatNumber', () => {
  it('pads single digit with leading zero', () => {
    expect(formatNumber(5)).toBe('05');
  });

  it('does not pad two-digit number', () => {
    expect(formatNumber(12)).toBe('12');
  });

  it('handles zero', () => {
    expect(formatNumber(0)).toBe('00');
  });
});

describe('formatTime', () => {
  it('formats 0 seconds as 00:00', () => {
    expect(formatTime(0)).toEqual({ minutes: '00', seconds: '00' });
  });

  it('formats 90 seconds as 01:30', () => {
    expect(formatTime(90)).toEqual({ minutes: '01', seconds: '30' });
  });

  it('formats 1500 seconds (25 min) correctly', () => {
    expect(formatTime(1500)).toEqual({ minutes: '25', seconds: '00' });
  });

  it('formats partial seconds correctly', () => {
    expect(formatTime(61)).toEqual({ minutes: '01', seconds: '01' });
  });
});

describe('minutesToSeconds', () => {
  it('converts 25 minutes to 1500 seconds', () => {
    expect(minutesToSeconds(25)).toBe(1500);
  });

  it('converts 0 to 0', () => {
    expect(minutesToSeconds(0)).toBe(0);
  });

  it('converts 1 minute to 60 seconds', () => {
    expect(minutesToSeconds(1)).toBe(60);
  });
});

describe('secondsToMinutes', () => {
  it('converts 1500 seconds to 25 minutes', () => {
    expect(secondsToMinutes(1500)).toBe(25);
  });

  it('floors fractional minutes', () => {
    expect(secondsToMinutes(90)).toBe(1);
  });

  it('converts 0 to 0', () => {
    expect(secondsToMinutes(0)).toBe(0);
  });
});
