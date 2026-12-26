export function Loading() {
  return <p className="text-soft" role="status">Loading…</p>;
}

export function ErrorMessage({ children }) {
  return children ? <p className="mb-5 border-l-4 border-berry py-1 pl-3 text-berry" role="alert">{children}</p> : null;
}

export function EmptyState({ title, children }) {
  return (
    <div className="max-w-md space-y-4 py-10">
      <h2>{title}</h2>
      {children}
    </div>
  );
}
