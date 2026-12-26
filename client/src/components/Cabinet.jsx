import { Link } from 'react-router-dom';
import Package from './Package.jsx';
import Status from './Status.jsx';

const SHELVES = ['EXPIRED', 'EXPIRING_SOON', 'VALID'];

/** The home medicine cabinet: one shelf for every status. */
export default function Cabinet({ medicines, isExample = false }) {
  // Packages stand on the shelf board, which is 8px high.
  const place = 'flex h-full items-end pb-2';

  return (
    <div className="space-y-5 rounded-lg border-8 border-plum bg-blush px-4 pt-5 pb-6 sm:px-7">
      {SHELVES.map((status) => {
        const onShelf = medicines.filter((medicine) => medicine.status === status);
        return (
          <section key={status} className="grid gap-x-6 gap-y-1 md:grid-cols-[9.5rem_1fr]">
            <h3 className="flex items-baseline gap-3 self-end md:flex-col md:gap-0 md:pb-2">
              <span className="font-serif text-3xl leading-tight">{onShelf.length}</span>
              {isExample
                ? <Status status={status} />
                : <Link to={`/medicines?status=${status}`} className="text-ink"><Status status={status} /></Link>}
            </h3>
            {onShelf.length > 0 ? (
              <ul className="shelf">
                {onShelf.map((medicine) => (
                  <li key={medicine.id} className="h-full">
                    {isExample
                      ? <span className={place}><Package medicine={medicine} /></span>
                      : (
                        <Link to={`/medicines/${medicine.id}`} className={`${place} no-underline transition-transform hover:-translate-y-1`}>
                          <Package medicine={medicine} />
                        </Link>
                      )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="border-b-8 border-plum pt-8 pb-2 text-soft">This shelf is empty.</p>
            )}
          </section>
        );
      })}
    </div>
  );
}
