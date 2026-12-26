import { describe, expect, it } from 'vitest';
import { buildReminder } from '../../src/services/reminderService.js';

const TODAY = '2026-06-15';
const medicine = (expiryDate) => ({ id: 7, name: 'Test tablets', expiryDate });

describe('buildReminder', () => {
  it('needs no reminder for a valid medicine', () => {
    expect(buildReminder(medicine('2027-06-15'), TODAY)).toBeNull();
  });

  it('describes a medicine that expires soon', () => {
    expect(buildReminder(medicine('2026-06-20'), TODAY)).toEqual({
      medicineId: 7,
      type: 'EXPIRING_SOON',
      message: 'Test tablets reaches its expiry date on 20 June 2026.',
    });
  });

  it('describes an expired medicine', () => {
    expect(buildReminder(medicine('2026-06-01'), TODAY)).toEqual({
      medicineId: 7,
      type: 'EXPIRED',
      message: 'Test tablets passed its expiry date on 1 June 2026.',
    });
  });
});
