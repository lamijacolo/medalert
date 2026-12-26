// Checks in the browser give an answer immediately, without a request.
// The server checks everything again, because a request can be sent without this page.
// Every function returns an object with one message for each wrong field.

function isEmail(text) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text.trim());
}

function checkRequired(values, labels) {
  const errors = {};
  for (const [name, label] of Object.entries(labels)) {
    if (values[name].trim() === '') errors[name] = `${label} is required.`;
  }
  return errors;
}

export function validateLogin(values) {
  const errors = checkRequired(values, { email: 'Email', password: 'Password' });
  if (!errors.email && !isEmail(values.email)) errors.email = 'Enter a valid email address.';
  return errors;
}

export function validateRegister(values) {
  const errors = checkRequired(values, { name: 'Name', email: 'Email' });
  if (!errors.email && !isEmail(values.email)) errors.email = 'Enter a valid email address.';
  if (values.password.length < 8) errors.password = 'Use at least 8 characters.';
  return errors;
}

export function validateMedicine(values) {
  const errors = checkRequired(values, { name: 'Name' });
  const year = Number(values.expiryDate.slice(0, 4));
  if (!values.expiryDate) errors.expiryDate = 'Enter a valid expiry date.';
  else if (year < 2000 || year > 2100) errors.expiryDate = 'Enter a year between 2000 and 2100.';

  const quantity = Number(values.quantity);
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > 100000) {
    errors.quantity = 'Quantity must be a whole number from 0 to 100000.';
  }
  return errors;
}

export function validateArticle(values) {
  const errors = checkRequired(values, { title: 'Title', summary: 'Summary', content: 'Content' });
  if (!values.categoryId) errors.categoryId = 'Choose a category.';
  if (values.sourceUrl && !/^https?:\/\/\S+$/.test(values.sourceUrl.trim())) {
    errors.sourceUrl = 'Enter a full link that starts with https://.';
  }
  return errors;
}

export const validateCategory = (values) => checkRequired(values, { name: 'Name' });
