import { describe, expect, it } from 'vitest';
import { getExpiryStatus } from '../../src/services/expiryService.js';

const TODAY = '2026-06-15';

describe('getExpiryStatus with a 30-day limit', () => {
  it.each([
    ['a year ago', '2025-06-15', 'EXPIRED'],
    ['yesterday', '2026-06-14', 'EXPIRED'],
    ['today', '2026-06-15', 'EXPIRING_SOON'],
    ['tomorrow', '2026-06-16', 'EXPIRING_SOON'],
    ['in exactly 30 days', '2026-07-15', 'EXPIRING_SOON'],
    ['in 31 days', '2026-07-16', 'VALID'],
    ['next year', '2027-06-15', 'VALID'],
  ])('%s (%s) is %s', (_, expiryDate, expected) => {
    expect(getExpiryStatus(expiryDate, TODAY, 30)).toBe(expected);
  });

  it('uses the limit it is given', () => {
    expect(getExpiryStatus('2026-06-25', TODAY, 7)).toBe('VALID');
    expect(getExpiryStatus('2026-06-25', TODAY, 10)).toBe('EXPIRING_SOON');
  });
});
