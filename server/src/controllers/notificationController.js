import * as reminderService from '../services/reminderService.js';

export async function list(req, res) {
  res.json({ notifications: await reminderService.listReminders(req.user.id) });
}

export async function markAsRead(req, res) {
  res.json({ notification: await reminderService.markAsRead(req.user.id, req.valid.params.id) });
}

export async function markAllAsRead(req, res) {
  await reminderService.markAllAsRead(req.user.id);
  res.status(204).end();
}
