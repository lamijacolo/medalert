/**
 * Checks the values of one form. Every method checks a single field and saves
 * either a cleaned value in `values` or a message for the user in `errors`.
 */
export class FormCheck {
  constructor(input) {
    this.input = input;
    this.values = {};
    this.errors = {};
  }

  /** Text without spaces at the ends. An empty optional field becomes null. */
  text(name, label, { max, required = false }) {
    const value = this.input[name] ?? '';
    if (typeof value !== 'string') {
      this.errors[name] = `${label} must be text.`;
      return;
    }
    const text = value.trim();
    if (required && text === '') this.errors[name] = `${label} is required.`;
    else if (text.length > max) this.errors[name] = `${label} can have at most ${max} characters.`;
    else this.values[name] = text || null;
  }

  email(name) {
    this.text(name, 'Email', { max: 254, required: true });
    if (this.errors[name]) return;
    const email = this.values[name].toLowerCase();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) this.values[name] = email;
    else this.errors[name] = 'Enter a valid email address.';
  }

  /** A date as 'YYYY-MM-DD' that really exists, so 30 February is refused. */
  date(name) {
    const value = this.input[name];
    const hasFormat = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
    const date = new Date(hasFormat ? value : NaN);
    // JavaScript moves 2027-02-30 to 2 March, so the result is compared with the input.
    const exists = !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
    if (!exists) this.errors[name] = 'Enter a valid expiry date.';
    else if (value < '2000-01-01' || value > '2100-12-31') this.errors[name] = 'Enter a year between 2000 and 2100.';
    else this.values[name] = value;
  }

  wholeNumber(name, label, { min, max, required = false }) {
    const value = this.input[name] ?? null;
    if (value === null && !required) this.values[name] = null;
    else if (!Number.isInteger(value) || value < min || value > max) {
      this.errors[name] = `${label} must be a whole number from ${min} to ${max}.`;
    } else this.values[name] = value;
  }

  /** One of the allowed words. Uses `fallback` when the field is missing. */
  choice(name, allowed, fallback) {
    const value = this.input[name] ?? fallback;
    if (value !== undefined && !allowed.includes(value)) this.errors[name] = `Unknown value for ${name}.`;
    else this.values[name] = value;
  }
}
