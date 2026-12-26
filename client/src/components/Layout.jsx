import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { PHOTOGRAPHERS } from '../utils/photos.js';

const navClass = ({ isActive }) =>
  `border-b-2 py-1 text-white no-underline hover:text-amber ${isActive ? 'border-amber' : 'border-transparent'}`;

export default function Layout() {
  const { user, checking, unreadCount, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // The braces matter: newer browsers return a promise from scrollTo, and React
  // would try to use a returned value as a cleanup function.
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#content" className="sr-only focus:not-sr-only focus:p-3">Skip to content</a>
      <header className="bg-plum text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-9 gap-y-2 px-5 py-4">
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5 font-serif text-2xl text-white no-underline hover:text-white">
            <img src="/favicon.svg" alt="" className="size-8" />MedAlert
          </Link>
          <nav aria-label="Main" className="order-last flex basis-full flex-wrap gap-x-6 md:order-none md:flex-1 md:basis-auto">
            {user && (
              <>
                <NavLink to="/dashboard" className={navClass}>Dashboard</NavLink>
                <NavLink to="/medicines" className={navClass}>Medicines</NavLink>
                <NavLink to="/reminders" className={navClass}>
                  Reminders{unreadCount > 0 && <span data-testid="unread" className="text-amber"> ({unreadCount})</span>}
                </NavLink>
              </>
            )}
            <NavLink to="/education" className={navClass}>Education</NavLink>
            {user?.role === 'admin' && <NavLink to="/admin" className={navClass}>Admin</NavLink>}
          </nav>
          {!checking && (
            <div className="ml-auto flex items-center gap-5">
              {user ? (
                <button type="button" className="cursor-pointer hover:text-amber" onClick={handleLogout}>Log out</button>
              ) : (
                <>
                  <Link to="/login" className="text-white no-underline hover:text-amber">Log in</Link>
                  <Link to="/register" className="btn btn-amber max-sm:hidden">Register</Link>
                </>
              )}
            </div>
          )}
        </div>
      </header>

      <main id="content" className="flex-1"><Outlet /></main>

      <footer className="bg-plum text-white">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-6 px-5 py-10 md:grid-cols-[1.3fr_1fr]">
          <p>
            MedAlert helps you organise records. It does not give medical advice or tell you if a
            medicine is safe to use. Ask a pharmacist or a doctor about that.
          </p>
          <div className="space-y-2 text-sm text-lilac">
            <p>Student project for CS412 Web Application Development, International University of Sarajevo</p>
            <p>Photos from Unsplash by {PHOTOGRAPHERS}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
