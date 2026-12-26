import { useState } from 'react';
import { ErrorMessage } from './Feedback.jsx';

/** Asks for confirmation in place, so nothing is deleted with a single click. */
export default function DeleteButton({ what, onDelete }) {
  const [asking, setAsking] = useState(false);
  const [message, setMessage] = useState('');

  async function confirm() {
    try {
      await onDelete();
    } catch (error) {
      setMessage(error.message);
      setAsking(false);
    }
  }

  if (asking) {
    return (
      <span className="inline-flex flex-wrap items-center gap-2" role="group" aria-label={`Delete ${what}?`}>
        Delete {what}?
        <button type="button" className="btn" autoFocus onClick={confirm}>Delete</button>
        <button type="button" className="btn btn-plain" onClick={() => setAsking(false)}>Keep</button>
      </span>
    );
  }
  return (
    <>
      <button type="button" className="btn btn-plain" onClick={() => { setMessage(''); setAsking(true); }}>
        Delete<span className="sr-only"> {what}</span>
      </button>
      <ErrorMessage>{message}</ErrorMessage>
    </>
  );
}
