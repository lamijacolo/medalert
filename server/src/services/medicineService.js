import * as medicines from '../repositories/medicineRepository.js';
import * as notifications from '../repositories/notificationRepository.js';
import { notFound } from '../utils/errors.js';
import { withStatus } from './expiryService.js';
import { syncReminders } from './reminderService.js';

export async function listMedicines(userId, { status, ...filters } = {}) {
  const rows = await medicines.findAll(userId, filters);
  const result = rows.map((row) => withStatus(row));
  // Status is not a database column, so this filter runs here and not in SQL.
  return status ? result.filter((medicine) => medicine.status === status) : result;
}

export async function getMedicine(userId, id) {
  const medicine = await medicines.findById(userId, id);
  if (!medicine) throw notFound('Medicine');
  return withStatus(medicine);
}

export async function getMedicineWithReminders(userId, id) {
  const medicine = await getMedicine(userId, id);
  await syncReminders(userId);
  return { ...medicine, reminders: await notifications.findByMedicine(userId, id) };
}

export async function createMedicine(userId, data) {
  const medicine = await medicines.create(userId, data);
  await syncReminders(userId);
  return withStatus(medicine);
}

export async function updateMedicine(userId, id, data) {
  const before = await getMedicine(userId, id);
  const medicine = await medicines.update(userId, id, data);
  if (!medicine) throw notFound('Medicine');

  // Old reminders mention the old name and date, so they are replaced.
  if (before.name !== medicine.name || before.expiryDate !== medicine.expiryDate) {
    await notifications.removeByMedicine(userId, id);
  }
  await syncReminders(userId);
  return withStatus(medicine);
}

export async function deleteMedicine(userId, id) {
  const deleted = await medicines.remove(userId, id);
  if (!deleted) throw notFound('Medicine');
}

export const listCategories = (userId) => medicines.findCategories(userId);
