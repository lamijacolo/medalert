import session from 'express-session';
import { query } from './database.js';

/**
 * Keeps sessions in PostgreSQL, so users stay logged in when the server restarts.
 * express-session calls these methods and expects the answer in a callback.
 */
export class SessionStore extends session.Store {
  get(sid, callback) {
    query('SELECT data FROM sessions WHERE sid = $1 AND expires_at > now()', [sid])
      .then(([row]) => callback(null, row ? JSON.parse(row.data) : null), callback);
  }

  async #save(sid, data) {
    await query('DELETE FROM sessions WHERE expires_at <= now()');
    await query(
      `INSERT INTO sessions (sid, data, expires_at) VALUES ($1, $2, $3)
       ON CONFLICT (sid) DO UPDATE SET data = EXCLUDED.data, expires_at = EXCLUDED.expires_at`,
      [sid, JSON.stringify(data), new Date(data.cookie.expires)],
    );
  }

  set(sid, data, callback) {
    this.#save(sid, data).then(() => callback(null), callback);
  }

  destroy(sid, callback) {
    query('DELETE FROM sessions WHERE sid = $1', [sid]).then(() => callback(null), callback);
  }
}
