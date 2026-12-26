import config from '../config.js';
import * as articles from '../repositories/articleRepository.js';
import * as categories from '../repositories/categoryRepository.js';
import * as medicines from '../repositories/medicineRepository.js';
import * as users from '../repositories/userRepository.js';
import { hashPassword } from '../services/authService.js';
import { addDays, getToday } from '../utils/dates.js';
import { closeDatabase, initDatabase, query } from './database.js';
import { articleData, categoryData, medicineData } from './seedData.js';

// Deletes everything and inserts demo data. All medicine records are invented.

if (config.isProduction) throw new Error('The seed script deletes all data. It does not run in production.');

await initDatabase();
await query('TRUNCATE sessions, notifications, medicines, articles, categories, users RESTART IDENTITY');

const admin = await users.create({
  name: 'Admin', email: 'admin@example.com', passwordHash: await hashPassword('Admin123!'), role: 'admin',
});
const demo = await users.create({
  name: 'Demo User', email: 'demo@example.com', passwordHash: await hashPassword('Demo1234!'),
});

const categoryIds = {};
for (const category of categoryData) {
  categoryIds[category.name] = (await categories.create(category)).id;
}
for (const { category, ...article } of articleData) {
  await articles.create(admin.id, { ...article, categoryId: categoryIds[category] });
}
// Dates are relative to today, so the demo always shows all three statuses.
for (const { expiresIn, ...medicine } of medicineData) {
  await medicines.create(demo.id, { ...medicine, expiryDate: addDays(getToday(), expiresIn) });
}

await closeDatabase();
console.log('Demo data is ready.');
console.log('  User:  demo@example.com  / Demo1234!');
console.log('  Admin: admin@example.com / Admin123!');
