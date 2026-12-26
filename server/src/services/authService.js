import bcrypt from 'bcryptjs';
import config from '../config.js';
import * as users from '../repositories/userRepository.js';
import { conflict, unauthorized } from '../utils/errors.js';

const BCRYPT_ROUNDS = config.isTest ? 4 : 12;

export const hashPassword = (password) => bcrypt.hash(password, BCRYPT_ROUNDS);

export async function register({ name, email, password }) {
  // The role is not read from the request, so nobody can register as an admin.
  const user = await users.create({ name, email, passwordHash: await hashPassword(password) });
  if (!user) {
    throw conflict('An account with this email already exists.', {
      email: 'This email is already registered.',
    });
  }
  return user;
}

export async function login({ email, password }) {
  const account = await users.findByEmailWithPassword(email);
  const passwordMatches = account && (await bcrypt.compare(password, account.passwordHash));
  // One message for both cases, so it does not reveal which emails are registered.
  if (!passwordMatches) throw unauthorized('Email or password is incorrect.');
  return users.findById(account.id);
}
