import { Link, useParams } from 'react-router-dom';
import { useApi } from '../api/useApi.js';
import ArticleBody from '../components/ArticleBody.jsx';
import { ErrorMessage, Loading } from '../components/Feedback.jsx';
import Photo from '../components/Photo.jsx';
import { formatDate } from '../utils/format.js';
import { getCategoryPhoto } from '../utils/photos.js';

export default function ArticlePage() {
  const { id } = useParams();
  const { data, error } = useApi(`/articles/${id}`);
  if (error) return <ErrorMessage>{error.message}</ErrorMessage>;
  if (!data) return <Loading />;
  const { article } = data;

  return (
    <article className="mx-auto max-w-3xl">
      <Photo photo={getCategoryPhoto(article.categoryName)} className="mb-8 h-64 w-full rounded-lg sm:h-80" />
      <p className="mb-4"><Link to="/education">All articles</Link></p>
      <h1 className="mb-4">{article.title}</h1>
      <p className="mb-6 text-xl">{article.summary}</p>
      <ArticleBody text={article.content} />
      <footer className="mt-10 border-t border-line pt-4 text-sm">
        {article.sourceUrl && (
          <p>Source: <a href={article.sourceUrl} target="_blank" rel="noreferrer">{article.sourceName ?? article.sourceUrl}</a></p>
        )}
        <p>Category: {article.categoryName}. Last updated on {formatDate(article.updatedAt)}.</p>
      </footer>
    </article>
  );
}
