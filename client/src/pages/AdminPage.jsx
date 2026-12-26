import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import DeleteButton from '../components/DeleteButton.jsx';
import { ErrorMessage, Loading } from '../components/Feedback.jsx';
import Field from '../components/Field.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useForm } from '../components/useForm.js';
import { validateCategory } from '../utils/validation.js';

export default function AdminPage() {
  const articles = useApi('/admin/articles');
  const categories = useApi('/articles/categories');
  const [editing, setEditing] = useState(null);

  const error = articles.error ?? categories.error;
  if (error) return <ErrorMessage>{error.message}</ErrorMessage>;
  if (!articles.data || !categories.data) return <Loading />;

  function reloadAll() {
    setEditing(null);
    articles.reload();
    categories.reload();
  }

  async function remove(path) {
    await api.delete(path);
    reloadAll();
  }

  return (
    <>
      <PageHeader title="Manage education">
        <Link className="btn" to="/admin/articles/new">New article</Link>
      </PageHeader>

      <h2 className="mb-3">Articles</h2>
      <ul className="divide-y divide-line border-y border-line">
        {articles.data.articles.map((article) => (
          <li key={article.id} className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3">
            <div className="flex-[1_1_18rem]">
              <Link to={`/admin/articles/${article.id}/edit`}>{article.title}</Link>
              <p className="text-sm text-soft">{article.publishedAt ? 'Published' : 'Draft'} in {article.categoryName}</p>
            </div>
            <DeleteButton what="this article" onDelete={() => remove(`/admin/articles/${article.id}`)} />
          </li>
        ))}
      </ul>

      <div className="mt-14 grid gap-12 md:grid-cols-[3fr_2fr]">
        <section>
          <h2 className="mb-3">Categories</h2>
          <ul className="divide-y divide-line border-y border-line">
            {categories.data.categories.map((category) => (
              <li key={category.id} className="flex flex-wrap items-center gap-3 py-3">
                <div className="flex-[1_1_14rem]">
                  <p>{category.name}</p>
                  <p className="text-sm text-soft">{category.description}</p>
                </div>
                <button type="button" className="btn btn-plain" onClick={() => setEditing(category)}>
                  Edit<span className="sr-only"> {category.name}</span>
                </button>
                <DeleteButton what={category.name} onDelete={() => remove(`/admin/categories/${category.id}`)} />
              </li>
            ))}
          </ul>
        </section>
        {/* The key gives each category a fresh form. */}
        <CategoryForm key={editing?.id ?? 'new'} category={editing} onSaved={reloadAll} onCancel={() => setEditing(null)} />
      </div>
    </>
  );
}

function CategoryForm({ category, onSaved, onCancel }) {
  const initial = { name: category?.name ?? '', description: category?.description ?? '' };
  const form = useForm(initial, validateCategory, async (values) => {
    if (category) await api.put(`/admin/categories/${category.id}`, values);
    else await api.post('/admin/categories', values);
    form.setValues({ name: '', description: '' });
    onSaved();
  });

  return (
    <form onSubmit={form.handleSubmit} noValidate>
      <h2 className="mb-3">{category ? `Edit ${category.name}` : 'New category'}</h2>
      <ErrorMessage>{form.message}</ErrorMessage>
      <Field label="Name" maxLength={60} {...form.bind('name')} />
      <Field label="Description" optional maxLength={300} {...form.bind('description')} />
      <div className="flex gap-3">
        <button className="btn" disabled={form.saving}>{category ? 'Save changes' : 'Add category'}</button>
        {category && <button type="button" className="btn btn-plain" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
