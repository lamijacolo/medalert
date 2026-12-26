import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import config from '../config.js';

const DATE_TYPE = 1082; // PostgreSQL type id of DATE
const schemaPath = new URL('./schema.sql', import.meta.url);
const dataDir = fileURLToPath(new URL('../../data', import.meta.url));

let database;

// Both drivers return DATE columns as plain 'YYYY-MM-DD' strings. A JavaScript
// Date would add a time and a time zone, which could move the date by one day.
const keepAsText = (value) => value;

async function connectToServer(url) {
  const { default: pg } = await import('pg');
  pg.types.setTypeParser(DATE_TYPE, keepAsText);
  const pool = new pg.Pool({ connectionString: url });
  return {
    query: (sql, params) => pool.query(sql, params),
    runScript: (sql) => pool.query(sql),
    close: () => pool.end(),
  };
}

async function openEmbedded(directory) {
  const { PGlite } = await import('@electric-sql/pglite');
  if (directory) mkdirSync(directory, { recursive: true });
  const db = await PGlite.create({
    dataDir: directory,
    parsers: { [DATE_TYPE]: keepAsText },
  });
  return {
    query: (sql, params) => db.query(sql, params),
    runScript: (sql) => db.exec(sql),
    close: () => db.close(),
  };
}

/**
 * Opens the database and creates missing tables.
 * - DATABASE_URL set: a normal PostgreSQL server.
 * - DATABASE_URL empty: PGlite, which is PostgreSQL running inside Node.
 * - Tests: PGlite in memory, so every test file starts with an empty database.
 */
export async function initDatabase() {
  if (config.isTest) database = await openEmbedded();
  else if (config.databaseUrl) database = await connectToServer(config.databaseUrl);
  else database = await openEmbedded(dataDir);

  await database.runScript(readFileSync(schemaPath, 'utf8'));
}

/** Runs one SQL statement and returns its rows. Values always go in `params`. */
export async function query(sql, params = []) {
  const result = await database.query(sql, params);
  return result.rows;
}

export async function closeDatabase() {
  await database?.close();
}
