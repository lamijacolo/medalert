import { useState } from 'react';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { EmptyState, ErrorMessage, Loading } from '../components/Feedback.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ReminderList from '../components/ReminderList.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function RemindersPage() {
  const { data, error, reload } = useApi('/notifications');
  const { refreshUnread } = useAuth();
  const [message, setMessage] = useState('');

  async function markAsRead(path) {
    setMessage('');
    try {
      await api.patch(path);
      refreshUnread();
      reload();
    } catch (caught) {
      setMessage(caught.message);
    }
  }

  if (error) return <ErrorMessage>{error.message}</ErrorMessage>;
  if (!data) return <Loading />;
  const hasUnread = data.notifications.some((reminder) => !reminder.readAt);

  return (
    <div className="max-w-3xl">
      <PageHeader title="Reminders">
        {hasUnread && (
          <button type="button" className="btn btn-plain" onClick={() => markAsRead('/notifications/read-all')}>Mark all as read</button>
        )}
      </PageHeader>
      <ErrorMessage>{message}</ErrorMessage>
      {data.notifications.length === 0 ? (
        <EmptyState title="No reminders">
          <p>A reminder appears here when a medicine is close to its expiry date or past it.</p>
        </EmptyState>
      ) : (
        <ReminderList reminders={data.notifications} onRead={(id) => markAsRead(`/notifications/${id}/read`)} />
      )}
    </div>
  );
}
