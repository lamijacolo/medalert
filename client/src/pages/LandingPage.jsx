import { Link } from 'react-router-dom';
import Cabinet from '../components/Cabinet.jsx';
import Photo from '../components/Photo.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { PHOTOS, getCategoryPhoto } from '../utils/photos.js';

const EXAMPLE = [
  ['Cough syrup', -40, 'EXPIRED'],
  ['Eye drops', -5, 'EXPIRED'],
  ['Paracetamol', 9, 'EXPIRING_SOON'],
  ['Nasal spray', 24, 'EXPIRING_SOON'],
  ['Allergy tablets', 95, 'VALID'],
  ['Antiseptic solution', 155, 'VALID'],
  ['Ibuprofen', 210, 'VALID'],
  ['Vitamin D', 330, 'VALID'],
];

/** Invented medicines with dates close to today, so the example never looks old. */
const exampleMedicines = EXAMPLE.map(([name, days, status], id) => ({
  id,
  name,
  status,
  expiryDate: new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10),
}));

const OECD_REPORT = 'https://www.oecd.org/en/publications/management-of-pharmaceutical-household-waste_3854026c-en/full-report/component-4.html';

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <>
      <section className="grid bg-plum text-white md:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-center px-5 py-16 md:py-24 md:pr-14 md:pl-[max(1.25rem,calc(50vw-34.75rem))]">
          <h1 className="text-5xl leading-[1.08] lg:text-6xl">What is in your medicine cabinet?</h1>
          <p className="mt-6 mb-9 max-w-lg text-xl">
            Most homes have a drawer full of old boxes. MedAlert helps you list them, see what has
            expired and find out how to get rid of it properly.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link className="btn btn-amber" to={user ? '/dashboard' : '/register'}>{user ? 'Open my cabinet' : 'Start your list'}</Link>
            <Link to="/education" className="text-white hover:text-amber">Read the articles</Link>
          </div>
        </div>
        <div className="relative h-80 md:h-auto">
          <Photo photo={PHOTOS.home} className="absolute inset-0 size-full" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="mb-3 text-3xl">Your cabinet, on three shelves</h2>
        <p className="mb-8 max-w-2xl">
          Enter the name and the expiry date from the box. MedAlert puts the medicine on the right
          shelf and reminds you in the app 30 days before the date.
        </p>
        <Cabinet medicines={exampleMedicines} isExample />
        <p className="mt-3 text-sm text-soft">An example with invented medicines</p>
      </section>

      <section className="bg-blush">
        <div className="mx-auto grid max-w-6xl items-center gap-x-14 gap-y-8 px-5 py-20 md:grid-cols-2">
          <Photo photo={getCategoryPhoto('Disposal')} className="h-72 w-full rounded-lg md:h-[26rem]" />
          <div className="space-y-4">
            <h2 className="text-3xl">Why we made it</h2>
            <p>
              In 2024, <a href="https://inforadar.ba/?p=33327">journalists asked 23 people</a> in Bosnia
              and Herzegovina what they do with old medicines. Fourteen of them said that they throw
              them in the ordinary bin. Pharmacies here are not required to take them back.
            </p>
            <p>
              The <a href={OECD_REPORT}>OECD</a> reports estimates that between 3% and 50% of household
              medicine becomes waste, and that flushed or dumped medicine can reach rivers and soil.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-x-12 gap-y-10 px-5 py-20 md:grid-cols-3">
        <div>
          <h2 className="mb-2 text-3xl text-berry">Organize</h2>
          <p>Write down what you have at home, with quantity and notes. Only you can see your list.</p>
        </div>
        <div>
          <h2 className="mb-2 text-3xl text-[#a75f12]">Track</h2>
          <p>See which dates are close, search your list and get reminders before a medicine expires.</p>
        </div>
        <div>
          <h2 className="mb-2 text-3xl text-teal">Learn</h2>
          <p>Read short articles with sources, and print a list of old medicines for the pharmacy.</p>
        </div>
      </section>
    </>
  );
}
