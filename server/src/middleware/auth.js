import * as users from '../repositories/userRepository.js';
import { forbidden, unauthorized } from '../utils/errors.js';

/**
 * Finds the logged-in user. The user is loaded from the database on every request,
 * so a changed role or a deleted account takes effect immediately.
 */
export async function requireAuth(req, res, next) {
  const { userId } = req.session;
  const user = userId && (await users.findById(userId));
  if (!user) throw unauthorized();
  req.user = user;
  next();
}

/** Must run after requireAuth. */
export function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') throw forbidden();
  next();
}
