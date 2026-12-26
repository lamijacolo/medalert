import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

/** Shares the logged-in user and the number of unread reminders with all pages. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  // The token is in an HttpOnly cookie, so only the server can say who is logged in.
  useEffect(() => {
    api.get('/auth/me')
      .then((data) => setUser(data.user), () => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    const endSession = () => setUser(null);
    window.addEventListener('session-ended', endSession);
    return () => window.removeEventListener('session-ended', endSession);
  }, []);

  const refreshUnread = useCallback(async () => {
    try {
      const { notifications } = await api.get('/notifications');
      setUnreadCount(notifications.filter((item) => !item.readAt).length);
    } catch {
      setUnreadCount(0); // the badge is only a hint, so a failure is not shown
    }
  }, []);

  useEffect(() => {
    if (user) refreshUnread();
    else setUnreadCount(0);
  }, [user, refreshUnread]);

  const value = useMemo(() => ({
    user,
    checking,
    unreadCount,
    refreshUnread,
    login: async (form) => setUser((await api.post('/auth/login', form)).user),
    register: async (form) => setUser((await api.post('/auth/register', form)).user),
    logout: async () => {
      await api.post('/auth/logout');
      setUser(null);
    },
  }), [user, checking, unreadCount, refreshUnread]);

  return <AuthContext value={value}>{children}</AuthContext>;
}
