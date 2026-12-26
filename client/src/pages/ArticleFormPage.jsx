import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { ErrorMessage, Loading } from '../components/Feedback.jsx';
import Field from '../components/Field.jsx';
import { useForm } from '../components/useForm.js';
import { validateArticle } from '../utils/validation.js';

const EMPTY = { title: '', summary: '', content: '', categoryId: '', sourceName: '', sourceUrl: '' };

export default function ArticleFormPage() {
  const { id } = useParams();
  return id ? <EditArticle id={id} /> : <ArticleForm />;
}

function EditArticle({ id }) {
  const { data, error } = useApi(`/admin/articles/${id}`);
  if (error) return <ErrorMessage>{error.message}</ErrorMessage>;
  if (!data) return <Loading />;
  return <ArticleForm article={data.article} />;
}

function ArticleForm({ article }) {
  const navigate = useNavigate();
  const { data: categoryData } = useApi('/articles/categories');
  const initial = {
    ...Object.fromEntries(Object.keys(EMPTY).map((key) => [key, String(article?.[key] ?? '')])),
    published: Boolean(article?.publishedAt),
  };

  const form = useForm(initial, validateArticle, async (values) => {
    const body = { ...values, categoryId: Number(values.categoryId) };
    if (article) await api.put(`/admin/articles/${article.id}`, body);
    else await api.post('/admin/articles', body);
    navigate('/admin');
  });

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6">{article ? 'Edit article' : 'New article'}</h1>
      <form onSubmit={form.handleSubmit} noValidate>
        <ErrorMessage>{form.message}</ErrorMessage>
        <Field label="Title" maxLength={160} {...form.bind('title')} />
        <Field label="Category" as="select" {...form.bind('categoryId')}>
          <option value="">Choose a category</option>
          {categoryData?.categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </Field>
        <Field label="Summary" as="textarea" rows={2} maxLength={300} {...form.bind('summary')} />
        <Field label="Content" as="textarea" rows={14} maxLength={20000}
          hint='Leave an empty line between paragraphs. Start a heading with "## " and a list item with "- ".' {...form.bind('content')} />
        <Field label="Source name" optional maxLength={160} {...form.bind('sourceName')} />
        <Field label="Source link" optional type="url" maxLength={500} {...form.bind('sourceUrl')} />
        <label className="mb-6 flex items-baseline gap-3">
          <input type="checkbox" className="accent-berry" checked={form.values.published}
            onChange={(event) => form.setValue('published', event.target.checked)} />
          Published. Visitors cannot see an article that is not published.
        </label>
        <div className="flex items-center gap-5">
          <button className="btn" disabled={form.saving}>{article ? 'Save changes' : 'Add article'}</button>
          <Link to="/admin">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
