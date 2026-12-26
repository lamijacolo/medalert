import request from 'supertest';
import { beforeAll, describe, expect, it } from 'vitest';
import { addDays, getToday } from '../../src/utils/dates.js';
import { loginAs, startTestApp } from '../helpers.js';

let app;
beforeAll(async () => { app = await startTestApp(); });

describe('list for the pharmacy (Handlebars page)', () => {
  it('sends visitors to the login page', () =>
    request(app).get('/pharmacy-list').expect(302).expect('Location', '/login'));

  it('shows only expired medicines and escapes HTML', async () => {
    const client = await loginAs(app, 'print@example.com');
    await client.post('/api/medicines').send({ name: '<b>Old</b> syrup', expiryDate: addDays(getToday(), -1) }).expect(201);
    await client.post('/api/medicines').send({ name: 'New tablets', expiryDate: addDays(getToday(), 90) }).expect(201);
    const { text } = await client.get('/pharmacy-list').expect(200);
    expect(text).toContain('&lt;b&gt;Old&lt;/b&gt; syrup');
    expect(text).not.toContain('New tablets');
  });
});
