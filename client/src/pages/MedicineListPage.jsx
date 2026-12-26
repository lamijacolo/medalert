import { Link, useSearchParams } from 'react-router-dom';
import { useApi } from '../api/useApi.js';
import { EmptyState, ErrorMessage, Loading } from '../components/Feedback.jsx';
import Field from '../components/Field.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Status from '../components/Status.jsx';
import { STATUS_LABELS, describeDaysLeft, formatDate } from '../utils/format.js';

const SORT_OPTIONS = {
  'expiryDate-asc': 'Expiry date, soonest first',
  'expiryDate-desc': 'Expiry date, latest first',
  'name-asc': 'Name, A to Z',
  'createdAt-desc': 'Recently added',
};

export default function MedicineListPage() {
  // Filters are kept in the address, so they survive a refresh and the back button.
  const [params, setParams] = useSearchParams();
  const { data, error } = useApi(`/medicines?${params}`);
  const { data: categoryData } = useApi('/medicines/categories');

  function setFilters(changes) {
    const next = new URLSearchParams(params);
    for (const [name, value] of Object.entries(changes)) {
      if (value) next.set(name, value);
      else next.delete(name);
    }
    setParams(next, { replace: true });
  }

  const sortValue = `${params.get('sort') ?? 'expiryDate'}-${params.get('order') ?? 'asc'}`;
  const hasFilters = ['q', 'status', 'category'].some((name) => params.has(name));

  return (
    <>
      <PageHeader title="Medicines">
        <Link className="btn" to="/medicines/new">Add medicine</Link>
      </PageHeader>

      <form className="mb-8 grid rounded-lg bg-blush px-5 pt-5 grid-cols-2 gap-x-4 md:grid-cols-[2fr_1fr_1fr_1.6fr]" role="search" onSubmit={(event) => event.preventDefault()}>
        <div className="max-md:col-span-2">
          <Field label="Search by name" type="search" value={params.get('q') ?? ''}
            onChange={(event) => setFilters({ q: event.target.value })} />
        </div>
        <Field label="Status" as="select" value={params.get('status') ?? ''}
          onChange={(event) => setFilters({ status: event.target.value })}>
          <option value="">All</option>
          {Object.entries(STATUS_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Field>
        <Field label="Category" as="select" value={params.get('category') ?? ''}
          onChange={(event) => setFilters({ category: event.target.value })}>
          <option value="">All</option>
          {categoryData?.categories.map((name) => <option key={name}>{name}</option>)}
        </Field>
        <div className="max-md:col-span-2">
          <Field label="Sort by" as="select" value={sortValue}
            onChange={(event) => {
              const [sort, order] = event.target.value.split('-');
              setFilters({ sort, order });
            }}>
            {Object.entries(SORT_OPTIONS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </Field>
        </div>
      </form>

      {error && <ErrorMessage>{error.message}</ErrorMessage>}
      {!data && !error && <Loading />}
      {data?.medicines.length === 0 && (hasFilters ? (
        <EmptyState title="No medicine matches these filters">
          <button type="button" className="btn btn-plain" onClick={() => setParams({})}>Clear filters</button>
        </EmptyState>
      ) : (
        <EmptyState title="Your list is empty">
          <p>Add the medicines you have at home to see when they expire.</p>
        </EmptyState>
      ))}
      {data?.medicines.length > 0 && <MedicineTable medicines={data.medicines} />}
    </>
  );
}

/** On phones the category and quantity columns are hidden. They are on the detail page. */
function MedicineTable({ medicines }) {
  const cell = 'py-3 pr-4 align-top';
  const wideOnly = `${cell} hidden md:table-cell`;
  return (
    <table className="mt-3 w-full text-left">
      <thead className="border-b-2 border-plum">
        <tr>
          <th className={cell}>Name</th>
          <th className={wideOnly}>Category</th>
          <th className={wideOnly}>Quantity</th>
          <th className={cell}>Expiry date</th>
          <th className="py-3">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line border-b border-line">
        {medicines.map((medicine) => (
          <tr key={medicine.id}>
            <td className={`${cell} wrap-anywhere`}><Link to={`/medicines/${medicine.id}`}>{medicine.name}</Link></td>
            <td className={wideOnly}>{medicine.category ?? '–'}</td>
            <td className={wideOnly}>{medicine.quantity ?? '–'}</td>
            <td className={cell}>
              {formatDate(medicine.expiryDate)}
              <span className="block text-sm text-soft">{describeDaysLeft(medicine.daysLeft)}</span>
            </td>
            <td className="py-3 align-top max-sm:text-sm"><Status status={medicine.status} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
