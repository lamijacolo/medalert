import { useId } from 'react';

/** A form control with its label, hint and error message connected for screen readers. */
export default function Field({ label, hint, error, optional = false, as: Control = 'input', children, ...props }) {
  const id = useId();
  const text = error || hint;
  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-1 block font-semibold">
        {label}{optional && <span className="font-normal text-soft"> (optional)</span>}
      </label>
      <Control
        id={id}
        className="input"
        aria-invalid={error ? true : undefined}
        aria-describedby={text ? `${id}-text` : undefined}
        {...props}
      >
        {children}
      </Control>
      {text && <p id={`${id}-text`} className={`mt-1 text-sm ${error ? 'font-semibold text-berry' : 'text-soft'}`}>{text}</p>}
    </div>
  );
}
