import * as articles from '../repositories/articleRepository.js';
import * as categories from '../repositories/categoryRepository.js';
import { conflict, notFound } from '../utils/errors.js';

const FOREIGN_KEY_VIOLATION = '23503';
const UNIQUE_VIOLATION = '23505';

/** Turns expected PostgreSQL errors into messages the user can act on. */
async function translateErrors(work, messages) {
  try {
    return await work();
  } catch (error) {
    if (messages[error.code]) throw conflict(messages[error.code]);
    throw error;
  }
}

const unknownCategory = { [FOREIGN_KEY_VIOLATION]: 'This category no longer exists. Choose another one.' };
const duplicateName = { [UNIQUE_VIOLATION]: 'A category with this name already exists.' };

export const listPublished = (filters) => articles.findAll({ ...filters, publishedOnly: true });
export const listAll = () => articles.findAll({});

export async function getPublished(id) {
  const article = await articles.findById(id);
  // A draft looks the same as a missing article to visitors.
  if (!article?.publishedAt) throw notFound('Article');
  return article;
}

export async function getAny(id) {
  const article = await articles.findById(id);
  if (!article) throw notFound('Article');
  return article;
}

export async function createArticle(authorId, data) {
  const id = await translateErrors(() => articles.create(authorId, data), unknownCategory);
  return articles.findById(id);
}

export async function updateArticle(id, data) {
  const updated = await translateErrors(() => articles.update(id, data), unknownCategory);
  if (!updated) throw notFound('Article');
  return articles.findById(id);
}

export async function deleteArticle(id) {
  if (!(await articles.remove(id))) throw notFound('Article');
}

export const listCategories = () => categories.findAll();

export const createCategory = (data) =>
  translateErrors(() => categories.create(data), duplicateName);

export async function updateCategory(id, data) {
  const category = await translateErrors(() => categories.update(id, data), duplicateName);
  if (!category) throw notFound('Category');
  return category;
}

export async function deleteCategory(id) {
  const deleted = await translateErrors(() => categories.remove(id), {
    [FOREIGN_KEY_VIOLATION]: 'This category still has articles. Move or delete them first.',
  });
  if (!deleted) throw notFound('Category');
}
