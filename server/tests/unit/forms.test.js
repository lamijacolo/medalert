import { describe, expect, it } from 'vitest';
import { articleForm, idParams, medicineForm, registerForm } from '../../src/validation/forms.js';

describe('medicineForm', () => {
  const valid = { name: 'Tablets', expiryDate: '2027-01-31' };

  it('trims text and turns empty optional fields into null', () => {
    const { values, errors } = medicineForm({ ...valid, name: '  Tablets ', category: '', quantity: null });
    expect(errors).toEqual({});
    expect(values).toEqual({
      name: 'Tablets', category: null, expiryDate: '2027-01-31', quantity: null, storageNotes: null, userNotes: null,
    });
  });

  it('accepts a date in the past and a leap day', () => {
    expect(medicineForm({ ...valid, expiryDate: '2020-01-01' }).errors).toEqual({});
    expect(medicineForm({ ...valid, expiryDate: '2028-02-29' }).errors).toEqual({});
  });

  it.each([
    ['no name', { name: '   ' }, 'name', 'Name is required.'],
    ['a name that is not text', { name: { a: 1 } }, 'name', 'Name must be text.'],
    ['a name that is too long', { name: 'a'.repeat(121) }, 'name', 'Name can have at most 120 characters.'],
    ['no date', { expiryDate: undefined }, 'expiryDate', 'Enter a valid expiry date.'],
    ['a date that does not exist', { expiryDate: '2027-02-30' }, 'expiryDate', 'Enter a valid expiry date.'],
    ['a month that does not exist', { expiryDate: '2027-13-01' }, 'expiryDate', 'Enter a valid expiry date.'],
    ['a date in another format', { expiryDate: '31.01.2027' }, 'expiryDate', 'Enter a valid expiry date.'],
    ['a year that is too far away', { expiryDate: '2999-01-01' }, 'expiryDate', 'Enter a year between 2000 and 2100.'],
    ['a negative quantity', { quantity: -1 }, 'quantity', 'Quantity must be a whole number from 0 to 100000.'],
    ['a decimal quantity', { quantity: 1.5 }, 'quantity', 'Quantity must be a whole number from 0 to 100000.'],
  ])('rejects %s', (_, change, field, message) => {
    expect(medicineForm({ ...valid, ...change }).errors).toEqual({ [field]: message });
  });
});

describe('registerForm', () => {
  const valid = { name: 'Ana', email: ' Ana@Example.com ', password: 'longenough' };

  it('cleans the email and ignores unknown fields such as role', () => {
    expect(registerForm({ ...valid, role: 'admin' }).values)
      .toEqual({ name: 'Ana', email: 'ana@example.com', password: 'longenough' });
  });

  it('rejects a short password and a wrong email', () => {
    expect(registerForm({ ...valid, email: 'ana', password: 'short' }).errors)
      .toEqual({ email: 'Enter a valid email address.', password: 'Use at least 8 characters.' });
  });
});

describe('articleForm', () => {
  const valid = { title: 'T', summary: 'S', content: 'C', categoryId: 1 };

  it('accepts only web links as a source', () => {
    expect(articleForm({ ...valid, sourceUrl: 'javascript:alert(1)' }).errors.sourceUrl).toBeDefined();
    expect(articleForm({ ...valid, sourceUrl: 'https://www.who.int' }).errors).toEqual({});
    expect(articleForm({ ...valid, sourceUrl: '' }).values.sourceUrl).toBeNull();
  });
});

describe('idParams', () => {
  it('accepts whole numbers only', () => {
    expect(idParams({ id: '12' }).values.id).toBe(12);
    for (const id of ['abc', '0', '-1', '1.5', '99999999999']) expect(idParams({ id }).errors.id).toBeDefined();
  });
});
