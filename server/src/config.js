import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// server/.env is optional. Tests ignore it, so they never touch a real database.
const envFile = fileURLToPath(new URL('../.env', import.meta.url));
if (process.env.NODE_ENV !== 'test' && existsSync(envFile)) process.loadEnvFile(envFile);

const env = process.env;
const isProduction = env.NODE_ENV === 'production';

if (isProduction && !env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET must be set in production.');
}

const config = {
  isProduction,
  isTest: env.NODE_ENV === 'test',
  port: Number(env.PORT) || 4000,
  databaseUrl: env.DATABASE_URL || '',
  sessionSecret: env.SESSION_SECRET || 'development-only-secret',
  expiringSoonDays: Number(env.EXPIRING_SOON_DAYS) || 30,
  timeZone: env.APP_TIMEZONE || 'Europe/Sarajevo',
  cookieSecure: env.COOKIE_SECURE === 'true',
};

export default config;
