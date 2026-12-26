import config from '../config.js';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Today's date as 'YYYY-MM-DD' in the given time zone. */
export function getToday(now = new Date(), timeZone = config.timeZone) {
  // The en-CA locale formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** Whole days between two 'YYYY-MM-DD' dates. Negative if `to` is earlier. */
export function daysBetween(from, to) {
  // Date.parse reads date-only strings as UTC midnight, so every day is exactly
  // 24 hours long and daylight saving time cannot change the result.
  return Math.round((Date.parse(to) - Date.parse(from)) / MS_PER_DAY);
}

export function addDays(date, days) {
  return new Date(Date.parse(date) + days * MS_PER_DAY).toISOString().slice(0, 10);
}

/** Formats '2026-06-15' as '15 June 2026'. */
export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
