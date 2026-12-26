import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { syncReminders } from '../../src/services/reminderService.js';
import { addDays, getToday } from '../../src/utils/dates.js';
import { loginAs, startTestApp } from '../helpers.js';

const inDays = (days) => addDays(getToday(), days);
let app;
let client;
let counter = 0;

beforeAll(async () => { app = await startTestApp(); });
beforeEach(async () => { client = await loginAs(app, `user${++counter}@example.com`); });

const list = async () => (await client.get('/api/notifications').expect(200)).body.notifications;
const add = async (expiryDate) =>
  (await client.post('/api/medicines').send({ name: 'Drops', expiryDate }).expect(201)).body.medicine;

describe('reminders', () => {
  it('are created only for medicines that need attention, without duplicates', async () => {
    await add(inDays(100));
    await add(inDays(30));
    await add(inDays(-1));
    await list();
    expect((await list()).map((r) => r.type).sort()).toEqual(['EXPIRED', 'EXPIRING_SOON']);
  });

  it('stay read after they are marked as read', async () => {
    await add(inDays(3));
    const [reminder] = await list();
    expect(reminder.readAt).toBeNull();
    await client.patch(`/api/notifications/${reminder.id}/read`).expect(200);
    expect((await list())[0].readAt).not.toBeNull();
  });

  it('can all be marked as read together', async () => {
    await add(inDays(3));
    await add(inDays(4));
    await client.patch('/api/notifications/read-all').expect(204);
    expect((await list()).every((r) => r.readAt)).toBe(true);
  });

  it('disappear when the date is corrected and the medicine is valid again', async () => {
    const medicine = await add(inDays(-3));
    expect(await list()).toHaveLength(1);
    await client.put(`/api/medicines/${medicine.id}`).send({ name: 'Drops', expiryDate: inDays(300) }).expect(200);
    expect(await list()).toHaveLength(0);
  });

  it('change from "expiring soon" to "expired" as time passes', async () => {
    await add(inDays(2));
    const { id: userId } = (await client.get('/api/auth/me')).body.user;
    await syncReminders(userId, inDays(3));
    expect((await list()).filter((r) => r.type === 'EXPIRED')).toHaveLength(1);
  });

  it('are deleted together with the medicine', async () => {
    const medicine = await add(inDays(1));
    await client.delete(`/api/medicines/${medicine.id}`).expect(204);
    expect(await list()).toEqual([]);
  });
});
