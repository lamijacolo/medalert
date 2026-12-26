import * as medicines from '../repositories/medicineRepository.js';
import * as notifications from '../repositories/notificationRepository.js';
import { formatDate, getToday } from '../utils/dates.js';
import { notFound } from '../utils/errors.js';
import { STATUS, getExpiryStatus } from './expiryService.js';

/** Decides which reminder a medicine needs today. Returns null if it needs none. */
export function buildReminder(medicine, today = getToday()) {
  const status = getExpiryStatus(medicine.expiryDate, today);
  if (status === STATUS.VALID) return null;

  const date = formatDate(medicine.expiryDate);
  const message =
    status === STATUS.EXPIRED
      ? `${medicine.name} passed its expiry date on ${date}.`
      : `${medicine.name} reaches its expiry date on ${date}.`;
  return { medicineId: medicine.id, type: status, message };
}

/**
 * Creates missing reminders. This runs when the user opens the app or changes a
 * medicine, so no background job is needed. Running it twice creates no
 * duplicates, because the database allows one reminder per medicine and type.
 */
export async function syncReminders(userId, today = getToday()) {
  for (const medicine of await medicines.findAll(userId)) {
    const reminder = buildReminder(medicine, today);
    if (!reminder) continue;
    if (reminder.type === STATUS.EXPIRED) {
      await notifications.removeByMedicine(userId, medicine.id, STATUS.EXPIRING_SOON);
    }
    await notifications.createIfMissing(userId, reminder);
  }
}

export async function listReminders(userId) {
  await syncReminders(userId);
  return notifications.findAll(userId);
}

export async function markAsRead(userId, id) {
  const reminder = await notifications.markAsRead(userId, id);
  if (!reminder) throw notFound('Reminder');
  return reminder;
}

export const markAllAsRead = (userId) => notifications.markAllAsRead(userId);
