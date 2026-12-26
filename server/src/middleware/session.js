import session from 'express-session';
import config from '../config.js';
import { SessionStore } from '../db/SessionStore.js';

export const SESSION_COOKIE = 'medalert.sid';

export const cookieOptions = {
  httpOnly: true, // JavaScript in the browser cannot read the cookie
  sameSite: 'strict', // the cookie is not sent with requests from other websites
  secure: config.cookieSecure,
};

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

export const createSession = () => session({
  name: SESSION_COOKIE,
  secret: config.sessionSecret,
  store: new SessionStore(),
  resave: false,
  saveUninitialized: false, // visitors who are not logged in get no cookie
  cookie: { ...cookieOptions, maxAge: SEVEN_DAYS },
});
