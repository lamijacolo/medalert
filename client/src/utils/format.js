export const STATUS_LABELS = {
  VALID: 'Valid',
  EXPIRING_SOON: 'Expiring soon',
  EXPIRED: 'Expired',
};

/** Formats '2026-06-15' or a full timestamp as '15 Jun 2026'. */
export function formatDate(value) {
  const isDateOnly = value.length === 10;
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    // Date-only values are read as UTC, so they must also be shown as UTC.
    timeZone: isDateOnly ? 'UTC' : undefined,
  });
}

export function describeDaysLeft(days) {
  if (days === 0) return 'Today is the last day';
  const count = Math.abs(days);
  const unit = count === 1 ? 'day' : 'days';
  return days > 0 ? `${count} ${unit} left` : `${count} ${unit} ago`;
}

/** Formats '2026-06-15' as 'Jun 2026'. */
export function formatMonth(date) {
  return new Date(date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
