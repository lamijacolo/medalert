import request from 'supertest';
import { createApp } from '../src/app.js';
import { initDatabase } from '../src/db/database.js';
import * as categories from '../src/repositories/categoryRepository.js';
import * as users from '../src/repositories/userRepository.js';
import { hashPassword } from '../src/services/authService.js';

export const PASSWORD = 'Password1!';

/** Starts the app with a new, empty in-memory database. */
export async function startTestApp() {
  await initDatabase();
  return createApp();
}

/** Creates a user and returns a client that stays logged in (it keeps cookies). */
export async function loginAs(app, email, role = 'user') {
  await users.create({ name: 'Test', email, role, passwordHash: await hashPassword(PASSWORD) });
  const client = request.agent(app);
  await client.post('/api/auth/login').send({ email, password: PASSWORD }).expect(200);
  return client;
}

export const createCategory = (name) => categories.create({ name, description: null });
