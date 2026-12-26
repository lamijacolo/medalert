import { Link } from 'react-router-dom';
import { formatDate } from '../utils/format.js';
import Status from './Status.jsx';

export default function ReminderList({ reminders, onRead }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {reminders.map((reminder) => (
        <li key={reminder.id} className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
          <div className="flex-[1_1_16rem]">
            <Link to={`/medicines/${reminder.medicineId}`} className={reminder.readAt ? 'text-soft' : 'font-semibold'}>
              {reminder.message}
            </Link>
            <p className="text-sm text-soft">
              {reminder.readAt ? `Read on ${formatDate(reminder.readAt)}` : `Added on ${formatDate(reminder.createdAt)}`}
            </p>
          </div>
          <Status status={reminder.type} />
          {onRead && !reminder.readAt && (
            <button type="button" className="btn btn-plain" onClick={() => onRead(reminder.id)}>Mark as read</button>
          )}
        </li>
      ))}
    </ul>
  );
}
