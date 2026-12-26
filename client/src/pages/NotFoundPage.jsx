import { Link } from 'react-router-dom';
import { EmptyState } from '../components/Feedback.jsx';

export default function NotFoundPage() {
  return (
    <EmptyState title="This page does not exist">
      <p>The link may be old, or you may not have access to the page.</p>
      <Link className="btn" to="/">Go to the start page</Link>
    </EmptyState>
  );
}
