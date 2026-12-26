import { FormCheck } from './FormCheck.js';

const MAX_ID = 2147483647; // the largest INTEGER in PostgreSQL

// Every function gets the raw input and returns a FormCheck with values and errors.
// Fields that are not listed here (for example "role") are ignored.

export function registerForm(input) {
  const form = new FormCheck(input);
  form.text('name', 'Name', { max: 80, required: true });
  form.email('email');
  const { password } = input;
  if (typeof password !== 'string' || password.length < 8) form.errors.password = 'Use at least 8 characters.';
  // bcrypt only reads the first 72 bytes of a password.
  else if (Buffer.byteLength(password) > 72) form.errors.password = 'This password is too long.';
  else form.values.password = password;
  return form;
}

export function loginForm(input) {
  const form = new FormCheck(input);
  form.email('email');
  if (typeof input.password !== 'string' || input.password === '') form.errors.password = 'Password is required.';
  else form.values.password = input.password;
  return form;
}

export function medicineForm(input) {
  const form = new FormCheck(input);
  form.text('name', 'Name', { max: 120, required: true });
  form.text('category', 'Category', { max: 60 });
  // Past dates are allowed: finding expired medicines at home is the point of the app.
  form.date('expiryDate');
  form.wholeNumber('quantity', 'Quantity', { min: 0, max: 100000 });
  form.text('storageNotes', 'Storage notes', { max: 500 });
  form.text('userNotes', 'Personal notes', { max: 500 });
  return form;
}

export function medicineFilters(input) {
  const form = new FormCheck(input);
  form.text('q', 'Search', { max: 120 });
  form.text('category', 'Category', { max: 60 });
  form.choice('status', ['VALID', 'EXPIRING_SOON', 'EXPIRED']);
  form.choice('sort', ['name', 'createdAt', 'expiryDate'], 'expiryDate');
  form.choice('order', ['asc', 'desc'], 'asc');
  return form;
}

export function articleForm(input) {
  const form = new FormCheck(input);
  form.text('title', 'Title', { max: 160, required: true });
  form.text('summary', 'Summary', { max: 300, required: true });
  form.text('content', 'Content', { max: 20000, required: true });
  form.wholeNumber('categoryId', 'Category', { min: 1, max: MAX_ID, required: true });
  if (form.errors.categoryId) form.errors.categoryId = 'Choose a category.';
  form.text('sourceName', 'Source name', { max: 160 });
  form.text('sourceUrl', 'Source link', { max: 500 });
  // Only web links, so a "javascript:" address can never be saved.
  if (form.values.sourceUrl && !(/^https?:\/\//i.test(form.values.sourceUrl) && URL.canParse(form.values.sourceUrl))) {
    form.errors.sourceUrl = 'Enter a full link that starts with https://.';
  }
  form.values.published = input.published === true;
  return form;
}

export function articleFilters(input) {
  const form = new FormCheck(input);
  form.text('q', 'Search', { max: 120 });
  form.text('category', 'Category', { max: 60 });
  return form;
}

export function categoryForm(input) {
  const form = new FormCheck(input);
  form.text('name', 'Name', { max: 60, required: true });
  form.text('description', 'Description', { max: 300 });
  return form;
}

/** The :id part of an address, which always arrives as text. */
export function idParams(input) {
  const form = new FormCheck({ id: Number(input.id) });
  form.wholeNumber('id', 'Id', { min: 1, max: MAX_ID, required: true });
  return form;
}
