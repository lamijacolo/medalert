import { beforeAll, describe, expect, it } from 'vitest';
import { addDays, getToday } from '../../src/utils/dates.js';
import { loginAs, startTestApp } from '../helpers.js';

const inDays = (days) => addDays(getToday(), days);
let app;
let ana;
let mirza;

beforeAll(async () => {
  app = await startTestApp();
  ana = await loginAs(app, 'ana@example.com');
  mirza = await loginAs(app, 'mirza@example.com');
});

const add = async (client, data) =>
  (await client.post('/api/medicines').send(data).expect(201)).body.medicine;

describe('medicine CRUD', () => {
  it('creates, reads, updates and deletes a record', async () => {
    const created = await add(ana, { name: 'Tablets', expiryDate: inDays(100), quantity: 10 });
    expect(created).toMatchObject({ name: 'Tablets', status: 'VALID', daysLeft: 100, expiryDate: inDays(100) });

    const url = `/api/medicines/${created.id}`;
    const updated = await ana.put(url).send({ name: 'New tablets', expiryDate: inDays(5) }).expect(200);
    expect(updated.body.medicine).toMatchObject({ name: 'New tablets', status: 'EXPIRING_SOON', quantity: null });

    const read = await ana.get(url).expect(200);
    expect(read.body.medicine.name).toBe('New tablets');
    expect(read.body.medicine.reminders).toHaveLength(1);

    await ana.delete(url).expect(204);
    await ana.get(url).expect(404);
  });

  it('explains which field is wrong', async () => {
    const res = await ana.post('/api/medicines').send({ name: '', expiryDate: 'soon' }).expect(400);
    expect(res.body.error.fields).toEqual({ name: 'Name is required.', expiryDate: 'Enter a valid expiry date.' });
  });

  it('answers an id that is not a number with 400', () => ana.get('/api/medicines/abc').expect(400));
});

describe('access control', () => {
  it("hides one user's records from another user", async () => {
    const { id } = await add(ana, { name: 'Private', expiryDate: inDays(1) });
    const url = `/api/medicines/${id}`;
    await mirza.get(url).expect(404);
    await mirza.put(url).send({ name: 'Hacked', expiryDate: inDays(1) }).expect(404);
    await mirza.delete(url).expect(404);
    expect((await mirza.get('/api/medicines')).body.medicines).toEqual([]);
    expect((await ana.get(url)).body.medicine.name).toBe('Private');

    const { notifications } = (await ana.get('/api/notifications')).body;
    await mirza.patch(`/api/notifications/${notifications[0].id}/read`).expect(404);
  });
});

describe('search, filter and sort', () => {
  let client;
  const names = async (query) =>
    (await client.get('/api/medicines').query(query).expect(200)).body.medicines.map((m) => m.name);

  beforeAll(async () => {
    client = await loginAs(app, 'filters@example.com');
    await add(client, { name: 'Banana syrup', category: 'Cold', expiryDate: inDays(200) });
    await add(client, { name: 'apple drops', category: 'Eyes', expiryDate: inDays(10) });
    await add(client, { name: 'Cherry 100%', category: 'Cold', expiryDate: inDays(-1) });
  });

  it('sorts by expiry date by default', async () =>
    expect(await names({})).toEqual(['Cherry 100%', 'apple drops', 'Banana syrup']));
  it('sorts by name and ignores letter case', async () =>
    expect(await names({ sort: 'name' })).toEqual(['apple drops', 'Banana syrup', 'Cherry 100%']));
  it('sorts by the date added, newest first', async () =>
    expect(await names({ sort: 'createdAt', order: 'desc' })).toEqual(['Cherry 100%', 'apple drops', 'Banana syrup']));
  it('searches by name', async () => expect(await names({ q: 'SYRUP' })).toEqual(['Banana syrup']));
  it('treats % as normal text', async () => expect(await names({ q: '%' })).toEqual(['Cherry 100%']));
  it('filters by status', async () => expect(await names({ status: 'EXPIRED' })).toEqual(['Cherry 100%']));
  it('combines filters', async () =>
    expect(await names({ category: 'Cold', status: 'VALID' })).toEqual(['Banana syrup']));
  it('does not run SQL sent as text', async () => {
    expect(await names({ q: "'; DROP TABLE medicines; --" })).toEqual([]);
    expect(await names({})).toHaveLength(3);
  });
  it('rejects an unknown sort column', () => client.get('/api/medicines?sort=password').expect(400));
  it('lists the categories in use', async () =>
    expect((await client.get('/api/medicines/categories')).body.categories).toEqual(['Cold', 'Eyes']));

  it('counts every status on the dashboard', async () => {
    const { body } = await client.get('/api/dashboard').expect(200);
    expect(body.counts).toEqual({ total: 3, valid: 1, expiringSoon: 1, expired: 1 });
    expect(body.unreadReminders).toHaveLength(2);
    expect(body.cabinet).toHaveLength(3);
  });
});
