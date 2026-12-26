export default function PageHeader({ title, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <h1 className="wrap-anywhere">{title}</h1>
      {children}
    </div>
  );
}
