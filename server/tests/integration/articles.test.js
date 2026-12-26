import request from 'supertest';
import { beforeAll, describe, expect, it } from 'vitest';
import { createCategory, loginAs, startTestApp } from '../helpers.js';

let app;
let admin;
let user;
let category;
let article;

beforeAll(async () => {
  app = await startTestApp();
  admin = await loginAs(app, 'admin@example.com', 'admin');
  user = await loginAs(app, 'user@example.com');
  category = await createCategory('Storage');
  article = { title: 'Keep it dry', summary: 'Short text', content: 'Long text', categoryId: category.id };
});

const publicArticles = async (query = {}) =>
  (await request(app).get('/api/articles').query(query).expect(200)).body.articles;

describe('articles', () => {
  it('stay hidden while they are drafts and are public after publishing', async () => {
    const { id } = (await admin.post('/api/admin/articles').send(article).expect(201)).body.article;
    expect(await publicArticles()).toEqual([]);
    await request(app).get(`/api/articles/${id}`).expect(404);
    await admin.get(`/api/admin/articles/${id}`).expect(200);

    await admin.put(`/api/admin/articles/${id}`).send({ ...article, published: true }).expect(200);
    expect(await publicArticles()).toHaveLength(1);
    expect(await publicArticles({ q: 'LONG' })).toHaveLength(1);
    expect(await publicArticles({ q: 'missing' })).toHaveLength(0);
    expect(await publicArticles({ category: 'Storage' })).toHaveLength(1);

    await admin.delete(`/api/admin/articles/${id}`).expect(204);
    await request(app).get(`/api/articles/${id}`).expect(404);
  });

  it('need an existing category', () =>
    admin.post('/api/admin/articles').send({ ...article, categoryId: 9999 }).expect(409));
});

describe('admin permissions', () => {
  it('stop normal users', async () => {
    await user.get('/api/admin/articles').expect(403);
    await user.post('/api/admin/articles').send(article).expect(403);
    await user.delete(`/api/admin/categories/${category.id}`).expect(403);
  });
});

describe('categories', () => {
  it('can be created, renamed and deleted by an admin', async () => {
    const created = (await admin.post('/api/admin/categories').send({ name: 'Travel' }).expect(201)).body.category;
    await admin.post('/api/admin/categories').send({ name: 'Travel' }).expect(409);
    await admin.put(`/api/admin/categories/${created.id}`).send({ name: 'On the road' }).expect(200);
    await admin.delete(`/api/admin/categories/${created.id}`).expect(204);
    await admin.delete(`/api/admin/categories/${created.id}`).expect(404);
  });

  it('cannot be deleted while they contain articles', async () => {
    await admin.post('/api/admin/articles').send(article).expect(201);
    await admin.delete(`/api/admin/categories/${category.id}`).expect(409);
  });
});
