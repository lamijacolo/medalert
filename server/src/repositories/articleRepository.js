import { query } from '../db/database.js';

const LIST_COLUMNS = `a.id, a.title, a.summary, a.category_id AS "categoryId",
  c.name AS "categoryName", a.published_at AS "publishedAt", a.updated_at AS "updatedAt"`;

export function findAll({ q, category, publishedOnly = false }) {
  const conditions = ['TRUE'];
  const params = [];
  if (publishedOnly) conditions.push('a.published_at IS NOT NULL');
  if (q) {
    params.push(q);
    conditions.push(`position(lower($${params.length}) IN lower(a.title || ' ' || a.summary || ' ' || a.content)) > 0`);
  }
  if (category) {
    params.push(category);
    conditions.push(`c.name = $${params.length}`);
  }
  return query(
    `SELECT ${LIST_COLUMNS} FROM articles a JOIN categories c ON c.id = a.category_id
     WHERE ${conditions.join(' AND ')}
     ORDER BY c.name, a.title`,
    params,
  );
}

export async function findById(id) {
  const [article] = await query(
    `SELECT ${LIST_COLUMNS}, a.content, a.source_name AS "sourceName", a.source_url AS "sourceUrl"
     FROM articles a JOIN categories c ON c.id = a.category_id
     WHERE a.id = $1`,
    [id],
  );
  return article;
}

export async function create(authorId, data) {
  const [row] = await query(
    `INSERT INTO articles (author_id, category_id, title, summary, content, source_name, source_url, published_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, CASE WHEN $8::boolean THEN now() END)
     RETURNING id`,
    [authorId, data.categoryId, data.title, data.summary, data.content, data.sourceName, data.sourceUrl, data.published],
  );
  return row.id;
}

/** Keeps the first publishing date when a published article is edited. */
export async function update(id, data) {
  const rows = await query(
    `UPDATE articles
     SET category_id = $2, title = $3, summary = $4, content = $5, source_name = $6, source_url = $7,
         published_at = CASE WHEN $8::boolean THEN COALESCE(published_at, now()) END,
         updated_at = now()
     WHERE id = $1 RETURNING id`,
    [id, data.categoryId, data.title, data.summary, data.content, data.sourceName, data.sourceUrl, data.published],
  );
  return rows.length > 0;
}

export async function remove(id) {
  const rows = await query('DELETE FROM articles WHERE id = $1 RETURNING id', [id]);
  return rows.length > 0;
}
