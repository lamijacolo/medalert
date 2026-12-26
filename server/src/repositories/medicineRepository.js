import { query } from '../db/database.js';

// Every query filters by user_id, so one user can never reach another user's records.

const COLUMNS = `id, name, category, expiry_date AS "expiryDate", quantity,
  storage_notes AS "storageNotes", user_notes AS "userNotes",
  created_at AS "createdAt", updated_at AS "updatedAt"`;

// Column names cannot be sent as SQL parameters, so only these values are allowed.
const SORT_COLUMNS = {
  name: 'lower(name)',
  createdAt: 'created_at',
  expiryDate: 'expiry_date',
};

export function findAll(userId, { q, category, sort = 'expiryDate', order = 'asc' } = {}) {
  const conditions = ['user_id = $1'];
  const params = [userId];
  if (q) {
    params.push(q);
    conditions.push(`position(lower($${params.length}) IN lower(name)) > 0`);
  }
  if (category) {
    params.push(category);
    conditions.push(`category = $${params.length}`);
  }
  const direction = order === 'desc' ? 'DESC' : 'ASC';
  return query(
    `SELECT ${COLUMNS} FROM medicines
     WHERE ${conditions.join(' AND ')}
     ORDER BY ${SORT_COLUMNS[sort]} ${direction}, id ${direction}`,
    params,
  );
}

export async function findById(userId, id) {
  const [medicine] = await query(
    `SELECT ${COLUMNS} FROM medicines WHERE user_id = $1 AND id = $2`,
    [userId, id],
  );
  return medicine;
}

export async function findCategories(userId) {
  const rows = await query(
    `SELECT DISTINCT category FROM medicines
     WHERE user_id = $1 AND category IS NOT NULL ORDER BY category`,
    [userId],
  );
  return rows.map((row) => row.category);
}

export async function create(userId, data) {
  const [medicine] = await query(
    `INSERT INTO medicines (user_id, name, category, expiry_date, quantity, storage_notes, user_notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING ${COLUMNS}`,
    [userId, data.name, data.category, data.expiryDate, data.quantity, data.storageNotes, data.userNotes],
  );
  return medicine;
}

export async function update(userId, id, data) {
  const [medicine] = await query(
    `UPDATE medicines
     SET name = $3, category = $4, expiry_date = $5, quantity = $6,
         storage_notes = $7, user_notes = $8, updated_at = now()
     WHERE user_id = $1 AND id = $2
     RETURNING ${COLUMNS}`,
    [userId, id, data.name, data.category, data.expiryDate, data.quantity, data.storageNotes, data.userNotes],
  );
  return medicine;
}

export async function remove(userId, id) {
  const rows = await query('DELETE FROM medicines WHERE user_id = $1 AND id = $2 RETURNING id', [userId, id]);
  return rows.length > 0;
}
