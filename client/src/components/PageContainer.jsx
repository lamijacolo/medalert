import { Outlet } from 'react-router-dom';

/** Margins for all pages except those that use the full width of the screen. */
export default function PageContainer() {
  return <div className="mx-auto max-w-6xl px-5 py-12"><Outlet /></div>;
}
