import { calculatePetHappiness } from '../../../domain/entities/Pet';

describe('calculatePetHappiness', () => {
  it('returns true when timeRemaining is 0 and not running', () => {
    expect(calculatePetHappiness(0, false)).toBe(true);
  });

  it('returns false when timeRemaining is 0 but running', () => {
    expect(calculatePetHappiness(0, true)).toBe(false);
  });

  it('returns false when timeRemaining > 0 and not running', () => {
    expect(calculatePetHappiness(100, false)).toBe(false);
  });

  it('returns false when timeRemaining > 0 and running', () => {
    expect(calculatePetHappiness(100, true)).toBe(false);
  });
});
