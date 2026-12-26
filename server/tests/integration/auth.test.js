import request from 'supertest';
import { beforeAll, describe, expect, it } from 'vitest';
import * as users from '../../src/repositories/userRepository.js';
import { startTestApp } from '../helpers.js';

const account = { name: 'Lejla', email: 'lejla@example.com', password: 'Password1!' };
let app;
beforeAll(async () => { app = await startTestApp(); });

describe('auth endpoints', () => {
  it('registers a user, starts a session and never returns the password', async () => {
    const client = request.agent(app);
    const res = await client.post('/api/auth/register').send({ ...account, role: 'admin' }).expect(201);
    expect(res.body.user).toMatchObject({ email: account.email, role: 'user' });
    expect(JSON.stringify(res.body)).not.toMatch(/password/i);

    const cookie = res.headers['set-cookie'][0];
    expect(cookie).toContain('HttpOnly');
    expect(cookie).toContain('SameSite=Strict');
    await client.get('/api/auth/me').expect(200);
  });

  it('stores a bcrypt hash and not the password', async () => {
    const { passwordHash } = await users.findByEmailWithPassword(account.email);
    expect(passwordHash).toMatch(/^\$2[aby]\$/);
    expect(passwordHash).not.toContain(account.password);
  });

  it('rejects an email that is already registered, whatever the letter case', async () => {
    const res = await request(app).post('/api/auth/register')
      .send({ ...account, email: 'LEJLA@example.com' }).expect(409);
    expect(res.body.error.fields.email).toBeDefined();
  });

  it('gives the same answer for a wrong password and an unknown email', async () => {
    const wrong = await request(app).post('/api/auth/login').send({ ...account, password: 'nope' }).expect(401);
    const unknown = await request(app).post('/api/auth/login')
      .send({ email: 'nobody@example.com', password: 'nope' }).expect(401);
    expect(wrong.body).toEqual(unknown.body);
  });

  it('ends the session on logout', async () => {
    const client = request.agent(app);
    await client.post('/api/auth/login').send(account).expect(200);
    await client.post('/api/auth/logout').expect(204);
    await client.get('/api/auth/me').expect(401);
  });

  it.each(['/api/auth/me', '/api/dashboard', '/api/medicines', '/api/notifications', '/api/admin/articles'])(
    '%s needs a login', (url) => request(app).get(url).expect(401),
  );

  it('rejects an invented session cookie', () =>
    request(app).get('/api/medicines').set('Cookie', 'medalert.sid=invented').expect(401));

  it('creates a new session id at every login', async () => {
    const client = request.agent(app);
    const first = await client.post('/api/auth/login').send(account).expect(200);
    const second = await client.post('/api/auth/login').send(account).expect(200);
    expect(second.headers['set-cookie'][0]).not.toBe(first.headers['set-cookie'][0]);
  });

  it('makes the old cookie useless after logout', async () => {
    const login = await request(app).post('/api/auth/login').send(account).expect(200);
    const cookie = login.headers['set-cookie'][0].split(';')[0];
    await request(app).get('/api/auth/me').set('Cookie', cookie).expect(200);
    await request(app).post('/api/auth/logout').set('Cookie', cookie).expect(204);
    await request(app).get('/api/auth/me').set('Cookie', cookie).expect(401);
  });

  it('gives no cookie to visitors who are not logged in', async () => {
    const res = await request(app).get('/api/articles').expect(200);
    expect(res.headers['set-cookie']).toBeUndefined();
  });

  it('answers broken JSON with 400', () =>
    request(app).post('/api/auth/login').set('Content-Type', 'application/json').send('{').expect(400));
});
