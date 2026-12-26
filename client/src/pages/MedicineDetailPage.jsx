import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import DeleteButton from '../components/DeleteButton.jsx';
import { ErrorMessage, Loading } from '../components/Feedback.jsx';
import Package from '../components/Package.jsx';
import ReminderList from '../components/ReminderList.jsx';
import Status from '../components/Status.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { describeDaysLeft, formatDate } from '../utils/format.js';

/** Connects each status with the articles that help in that situation. */
const NEXT_STEP = {
  EXPIRED: { text: 'The printed date has passed.', link: 'How to dispose of old medicines', category: 'Disposal' },
  EXPIRING_SOON: { text: 'The printed date is close.', link: 'What expiry dates mean', category: 'Expiry dates' },
  VALID: { text: 'Good storage protects a medicine.', link: 'How to store medicines', category: 'Storage' },
};

export default function MedicineDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshUnread } = useAuth();
  const { data, error, reload } = useApi(`/medicines/${id}`);

  if (error) return <ErrorMessage>{error.message}</ErrorMessage>;
  if (!data) return <Loading />;
  const { medicine } = data;
  const nextStep = NEXT_STEP[medicine.status];
  const details = {
    'Expiry date': `${formatDate(medicine.expiryDate)} (${describeDaysLeft(medicine.daysLeft).toLowerCase()})`,
    Category: medicine.category,
    Quantity: medicine.quantity,
    'Storage notes': medicine.storageNotes,
    'Personal notes': medicine.userNotes,
    'Last changed': formatDate(medicine.updatedAt),
  };

  async function handleDelete() {
    await api.delete(`/medicines/${id}`);
    refreshUnread();
    navigate('/medicines', { replace: true });
  }

  async function handleRead(reminderId) {
    await api.patch(`/notifications/${reminderId}/read`);
    refreshUnread();
    reload();
  }

  return (
    <>
      <p className="mb-6"><Link to="/medicines">Back to medicines</Link></p>
      <div className="grid gap-x-14 gap-y-10 md:grid-cols-[1fr_20rem]">
        <div>
          <h1 className="mb-2 wrap-anywhere">{medicine.name}</h1>
          <p className="mb-6"><Status status={medicine.status} /></p>

          <dl className="divide-y divide-line border-y border-line">
            {Object.entries(details).map(([label, value]) => (
              <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-4 py-2.5">
                <dt className="text-soft">{label}</dt>
                <dd className="wrap-anywhere">{value ?? 'Not entered'}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link className="btn" to={`/medicines/${id}/edit`}>Edit</Link>
            <DeleteButton what={medicine.name} onDelete={handleDelete} />
          </div>
        </div>

        <aside className="self-start rounded-lg bg-blush p-6">
          <div className="mx-auto mb-6 w-32 border-b-8 border-plum"><Package medicine={medicine} /></div>
          <p className="font-semibold">{nextStep.text}</p>
          <p>
            <Link to={`/education?category=${encodeURIComponent(nextStep.category)}`}>{nextStep.link}</Link>
          </p>
          {medicine.status === 'EXPIRED' && <p><a href="/pharmacy-list">Print a list for the pharmacy</a></p>}
        </aside>
      </div>

      {medicine.reminders.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="mb-3">Reminders</h2>
          <ReminderList reminders={medicine.reminders} onRead={handleRead} />
        </section>
      )}
    </>
  );
}
