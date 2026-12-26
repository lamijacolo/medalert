import { query } from '../db/database.js';

const COLUMNS = `id, medicine_id AS "medicineId", type, message,
  read_at AS "readAt", created_at AS "createdAt"`;

/** Unread reminders first, then the newest. */
export function findAll(userId) {
  return query(
    `SELECT ${COLUMNS} FROM notifications
     WHERE user_id = $1
     ORDER BY (read_at IS NOT NULL), created_at DESC, id DESC`,
    [userId],
  );
}

export function findByMedicine(userId, medicineId) {
  return query(
    `SELECT ${COLUMNS} FROM notifications
     WHERE user_id = $1 AND medicine_id = $2 ORDER BY created_at DESC`,
    [userId, medicineId],
  );
}

export async function createIfMissing(userId, { medicineId, type, message }) {
  await query(
    `INSERT INTO notifications (user_id, medicine_id, type, message)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (medicine_id, type) DO NOTHING`,
    [userId, medicineId, type, message],
  );
}

/** Removes one type of reminder, or all of them when no type is given. */
export async function removeByMedicine(userId, medicineId, type = null) {
  await query(
    `DELETE FROM notifications
     WHERE user_id = $1 AND medicine_id = $2 AND ($3::varchar IS NULL OR type = $3)`,
    [userId, medicineId, type],
  );
}

export async function markAsRead(userId, id) {
  const [reminder] = await query(
    `UPDATE notifications SET read_at = COALESCE(read_at, now())
     WHERE user_id = $1 AND id = $2 RETURNING ${COLUMNS}`,
    [userId, id],
  );
  return reminder;
}

export async function markAllAsRead(userId) {
  await query('UPDATE notifications SET read_at = now() WHERE user_id = $1 AND read_at IS NULL', [userId]);
}
