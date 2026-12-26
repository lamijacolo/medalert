import { STATUS } from './expiryService.js';
import { listMedicines } from './medicineService.js';
import { listReminders } from './reminderService.js';

const LIST_SIZE = 5;

export async function getDashboard(userId) {
  const reminders = await listReminders(userId);
  const medicines = await listMedicines(userId, { sort: 'expiryDate', order: 'asc' });
  const count = (status) => medicines.filter((medicine) => medicine.status === status).length;

  return {
    counts: {
      total: medicines.length,
      valid: count(STATUS.VALID),
      expiringSoon: count(STATUS.EXPIRING_SOON),
      expired: count(STATUS.EXPIRED),
    },
    cabinet: medicines.map(({ id, name, expiryDate, status }) => ({ id, name, expiryDate, status })),
    recent: medicines.toSorted((a, b) => b.updatedAt - a.updatedAt).slice(0, LIST_SIZE),
    unreadReminders: reminders.filter((reminder) => !reminder.readAt).slice(0, LIST_SIZE),
  };
}
