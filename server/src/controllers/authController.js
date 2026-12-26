import { promisify } from 'node:util';
import { SESSION_COOKIE, cookieOptions } from '../middleware/session.js';
import * as authService from '../services/authService.js';

async function startSession(req, user) {
  // A new session id at login. An id that somebody knew before is useless after it.
  await promisify(req.session.regenerate).call(req.session);
  req.session.userId = user.id;
}

export async function register(req, res) {
  const user = await authService.register(req.valid.body);
  await startSession(req, user);
  res.status(201).json({ user });
}

export async function login(req, res) {
  const user = await authService.login(req.valid.body);
  await startSession(req, user);
  res.json({ user });
}

export async function logout(req, res) {
  await promisify(req.session.destroy).call(req.session);
  res.clearCookie(SESSION_COOKIE, cookieOptions);
  res.status(204).end();
}

export function me(req, res) {
  res.json({ user: req.user });
}
