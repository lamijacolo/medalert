import { STATUS_LABELS } from '../utils/format.js';

const COLORS = { EXPIRED: 'bg-berry', EXPIRING_SOON: 'bg-amber', VALID: 'bg-teal' };

// The status is always written in words, so colour is never the only signal.
export default function Status({ status }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className={`size-3 rounded-full ${COLORS[status]}`} />
      {STATUS_LABELS[status]}
    </span>
  );
}
