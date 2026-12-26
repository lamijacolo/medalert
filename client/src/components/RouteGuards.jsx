import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import { Loading } from './Feedback.jsx';

// These guards only decide what the browser shows.
// The real protection is on the server, in middleware/auth.js.

export function RequireAuth() {
  const { user, checking } = useAuth();
  const location = useLocation();
  if (checking) return <Loading />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

export function RequireAdmin() {
  const { user, checking } = useAuth();
  if (checking) return <Loading />;
  if (user?.role !== 'admin') return <NotFoundPage />;
  return <Outlet />;
}
