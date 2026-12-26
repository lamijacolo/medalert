import config from '../config.js';
import { daysBetween, getToday } from '../utils/dates.js';

export const STATUS = {
  VALID: 'VALID',
  EXPIRING_SOON: 'EXPIRING_SOON',
  EXPIRED: 'EXPIRED',
};

/**
 * The main business rule of the application:
 *   Expired        the expiry date is before today
 *   Expiring soon  the expiry date is today or within the next `soonDays` days
 *   Valid          the expiry date is later than that
 *
 * The status only organises records. It does not say if a medicine is safe to use.
 */
export function getExpiryStatus(expiryDate, today = getToday(), soonDays = config.expiringSoonDays) {
  const daysLeft = daysBetween(today, expiryDate);
  if (daysLeft < 0) return STATUS.EXPIRED;
  if (daysLeft <= soonDays) return STATUS.EXPIRING_SOON;
  return STATUS.VALID;
}

/** Adds the calculated fields. They are never stored, because they change every day. */
export function withStatus(medicine, today = getToday()) {
  return {
    ...medicine,
    status: getExpiryStatus(medicine.expiryDate, today),
    daysLeft: daysBetween(today, medicine.expiryDate),
  };
}
