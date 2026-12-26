import * as articleService from '../services/articleService.js';

// Public
export async function list(req, res) {
  res.json({ articles: await articleService.listPublished(req.valid.query) });
}

export async function detail(req, res) {
  res.json({ article: await articleService.getPublished(req.valid.params.id) });
}

export async function categories(req, res) {
  res.json({ categories: await articleService.listCategories() });
}

// Admin
export async function adminList(req, res) {
  res.json({ articles: await articleService.listAll() });
}

export async function adminDetail(req, res) {
  res.json({ article: await articleService.getAny(req.valid.params.id) });
}

export async function create(req, res) {
  res.status(201).json({ article: await articleService.createArticle(req.user.id, req.valid.body) });
}

export async function update(req, res) {
  res.json({ article: await articleService.updateArticle(req.valid.params.id, req.valid.body) });
}

export async function remove(req, res) {
  await articleService.deleteArticle(req.valid.params.id);
  res.status(204).end();
}

export async function createCategory(req, res) {
  res.status(201).json({ category: await articleService.createCategory(req.valid.body) });
}

export async function updateCategory(req, res) {
  res.json({ category: await articleService.updateCategory(req.valid.params.id, req.valid.body) });
}

export async function removeCategory(req, res) {
  await articleService.deleteCategory(req.valid.params.id);
  res.status(204).end();
}
