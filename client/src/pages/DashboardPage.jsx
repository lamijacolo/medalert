import { Link } from 'react-router-dom';
import { useApi } from '../api/useApi.js';
import Cabinet from '../components/Cabinet.jsx';
import { EmptyState, ErrorMessage, Loading } from '../components/Feedback.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ReminderList from '../components/ReminderList.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { describeDaysLeft } from '../utils/format.js';

export default function DashboardPage() {
  const { user } = useAuth();
  const { data, error } = useApi('/dashboard');
  if (error) return <ErrorMessage>{error.message}</ErrorMessage>;
  if (!data) return <Loading />;

  const { counts, cabinet, recent, unreadReminders } = data;

  if (counts.total === 0) {
    return (
      <EmptyState title={`Welcome, ${user.name}. Your cabinet is empty.`}>
        <p>Take one box from the drawer and enter its name and expiry date.</p>
        <Link className="btn" to="/medicines/new">Add your first medicine</Link>
      </EmptyState>
    );
  }

  return (
    <>
      <PageHeader title={`${user.name}, this is your cabinet`}>
        <Link className="btn" to="/medicines/new">Add medicine</Link>
      </PageHeader>
      <p className="mb-6">
        You have {counts.total} {counts.total === 1 ? 'medicine' : 'medicines'} at home.
        Click one to see its details.
      </p>
      <Cabinet medicines={cabinet} />

      {counts.expired > 0 && (
        <section className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-lg bg-amber px-6 py-5 text-plum">
          <p>
            <strong>Time to clear the top shelf.</strong> Take this list with you when you return old medicines.
          </p>
          <a className="btn border-plum bg-plum hover:bg-plum-light" href="/pharmacy-list">Print the pharmacy list</a>
        </section>
      )}

      <div className="mt-16 grid gap-12 lg:grid-cols-[3fr_2fr]">
        <section>
          <h2 className="mb-3">New reminders</h2>
          {unreadReminders.length > 0
            ? <ReminderList reminders={unreadReminders} />
            : <p className="text-soft">You have read all your reminders.</p>}
          <p className="mt-3"><Link to="/reminders">All reminders</Link></p>
        </section>
        <section>
          <h2 className="mb-3">Recently changed</h2>
          <ul className="divide-y divide-line border-y border-line">
            {recent.map((medicine) => (
              <li key={medicine.id} className="flex flex-wrap justify-between gap-x-4 py-3">
                <Link to={`/medicines/${medicine.id}`}>{medicine.name}</Link>
                <span className="text-soft">{describeDaysLeft(medicine.daysLeft)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
