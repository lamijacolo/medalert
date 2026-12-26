import { describe, expect, it } from 'vitest';
import { addDays, daysBetween, getToday } from '../../src/utils/dates.js';

describe('getToday', () => {
  it('uses the date in the chosen time zone, not the UTC date', () => {
    const lateEvening = new Date('2026-06-15T22:30:00Z'); // 00:30 on 16 June in Sarajevo
    expect(getToday(lateEvening, 'Europe/Sarajevo')).toBe('2026-06-16');
    expect(getToday(lateEvening, 'UTC')).toBe('2026-06-15');
  });
});

describe('daysBetween', () => {
  it('counts forwards and backwards', () => {
    expect(daysBetween('2026-06-15', '2026-06-20')).toBe(5);
    expect(daysBetween('2026-06-15', '2026-06-10')).toBe(-5);
    expect(daysBetween('2026-06-15', '2026-06-15')).toBe(0);
  });

  it('is correct across daylight saving time and leap days', () => {
    expect(daysBetween('2026-03-28', '2026-03-30')).toBe(2);
    expect(daysBetween('2028-02-28', '2028-03-01')).toBe(2);
  });
});

describe('addDays', () => {
  it('moves over the end of a year', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2027-01-01', -1)).toBe('2026-12-31');
  });
});
