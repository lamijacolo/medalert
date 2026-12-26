import { query } from '../db/database.js';

const PUBLIC_COLUMNS = 'id, name, email, role, created_at AS "createdAt"';

export async function findById(id) {
  const [user] = await query(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`, [id]);
  return user;
}

/** The only query that reads the password hash. */
export async function findByEmailWithPassword(email) {
  const [user] = await query(
    'SELECT id, password_hash AS "passwordHash" FROM users WHERE email = $1',
    [email],
  );
  return user;
}

/** Returns undefined if the email is already taken. */
export async function create({ name, email, passwordHash, role = 'user' }) {
  const [user] = await query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO NOTHING
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, role],
  );
  return user;
}
