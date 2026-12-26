import { query } from '../db/database.js';

export function findAll() {
  return query('SELECT id, name, description FROM categories ORDER BY name');
}

export async function create({ name, description }) {
  const [category] = await query(
    'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING id, name, description',
    [name, description],
  );
  return category;
}

export async function update(id, { name, description }) {
  const [category] = await query(
    'UPDATE categories SET name = $2, description = $3 WHERE id = $1 RETURNING id, name, description',
    [id, name, description],
  );
  return category;
}

export async function remove(id) {
  const rows = await query('DELETE FROM categories WHERE id = $1 RETURNING id', [id]);
  return rows.length > 0;
}
