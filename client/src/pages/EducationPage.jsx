import { Link, useSearchParams } from 'react-router-dom';
import { useApi } from '../api/useApi.js';
import { EmptyState, ErrorMessage, Loading } from '../components/Feedback.jsx';
import Field from '../components/Field.jsx';
import Photo from '../components/Photo.jsx';
import { getCategoryPhoto } from '../utils/photos.js';

export default function EducationPage() {
  const [params, setParams] = useSearchParams();
  const { data, error } = useApi(`/articles?${params}`);
  const { data: categoryData } = useApi('/articles/categories');

  function setFilter(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  const groups = (categoryData?.categories ?? [])
    .map((category) => ({ ...category, articles: data?.articles.filter((a) => a.categoryId === category.id) ?? [] }))
    .filter((category) => category.articles.length > 0);

  return (
    <>
      <h1 className="mb-3">Education</h1>
      <p className="mb-8 max-w-2xl">
        Short articles about medicines at home. For questions about your own medicine, ask a pharmacist.
      </p>

      <form className="grid max-w-2xl gap-x-4 sm:grid-cols-[2fr_1fr]" role="search" onSubmit={(event) => event.preventDefault()}>
        <Field label="Search articles" type="search" value={params.get('q') ?? ''}
          onChange={(event) => setFilter('q', event.target.value)} />
        <Field label="Category" as="select" value={params.get('category') ?? ''}
          onChange={(event) => setFilter('category', event.target.value)}>
          <option value="">All</option>
          {categoryData?.categories.map(({ id, name }) => <option key={id}>{name}</option>)}
        </Field>
      </form>

      {error && <ErrorMessage>{error.message}</ErrorMessage>}
      {!data && !error && <Loading />}
      {data?.articles.length === 0 && (
        <EmptyState title="No article found">
          <button type="button" className="btn btn-plain" onClick={() => setParams({})}>Show all articles</button>
        </EmptyState>
      )}
      {groups.map((group) => (
        <section key={group.id} className="mt-10 grid gap-x-12 gap-y-6 md:grid-cols-[2fr_3fr]">
          <Photo photo={getCategoryPhoto(group.name)} className="h-60 w-full rounded-lg md:h-72" />
          <div>
            <h2>{group.name}</h2>
            <p className="mb-5 text-soft">{group.description}</p>
            <ul className="space-y-4">
              {group.articles.map((article) => (
                <li key={article.id}>
                  <Link to={`/education/${article.id}`} className="font-semibold">{article.title}</Link>
                  <p>{article.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
