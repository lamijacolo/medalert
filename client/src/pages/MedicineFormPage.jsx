import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { ErrorMessage, Loading } from '../components/Feedback.jsx';
import Field from '../components/Field.jsx';
import { useForm } from '../components/useForm.js';
import { useAuth } from '../context/AuthContext.jsx';
import { validateMedicine } from '../utils/validation.js';

const EMPTY = { name: '', category: '', expiryDate: '', quantity: '', storageNotes: '', userNotes: '' };

/** The same page adds a new medicine and edits an existing one. */
export default function MedicineFormPage() {
  const { id } = useParams();
  return id ? <EditMedicine id={id} /> : <MedicineForm />;
}

function EditMedicine({ id }) {
  const { data, error } = useApi(`/medicines/${id}`);
  if (error) return <ErrorMessage>{error.message}</ErrorMessage>;
  if (!data) return <Loading />;
  return <MedicineForm medicine={data.medicine} />;
}

function MedicineForm({ medicine }) {
  const navigate = useNavigate();
  const { refreshUnread } = useAuth();
  const { data: categoryData } = useApi('/medicines/categories');

  // Inputs need text, so null values from the API become empty strings.
  const initial = medicine
    ? Object.fromEntries(Object.keys(EMPTY).map((key) => [key, String(medicine[key] ?? '')]))
    : EMPTY;

  const form = useForm(initial, validateMedicine, async (values) => {
    const body = { ...values, quantity: values.quantity === '' ? null : Number(values.quantity) };
    const saved = medicine
      ? await api.put(`/medicines/${medicine.id}`, body)
      : await api.post('/medicines', body);
    refreshUnread();
    navigate(`/medicines/${saved.medicine.id}`, { replace: Boolean(medicine) });
  });

  return (
    <div className="max-w-lg">
      <h1 className="mb-6">{medicine ? `Edit ${medicine.name}` : 'Add medicine'}</h1>
      <form onSubmit={form.handleSubmit} noValidate>
        <ErrorMessage>{form.message}</ErrorMessage>
        <Field label="Name" maxLength={120} hint="As written on the box." {...form.bind('name')} />
        <Field label="Expiry date" type="date" min="2000-01-01" max="2100-12-31"
          hint="If the box shows only a month and a year, check the leaflet or ask a pharmacist which day to enter."
          {...form.bind('expiryDate')} />
        <Field label="Category" optional maxLength={60} list="medicine-categories" hint="For example: Pain relief." {...form.bind('category')} />
        <datalist id="medicine-categories">
          {categoryData?.categories.map((name) => <option key={name} value={name} />)}
        </datalist>
        <Field label="Quantity" optional type="number" min="0" max="100000" hint="How many tablets, bottles or packs you have." {...form.bind('quantity')} />
        <Field label="Storage notes" optional as="textarea" rows={2} maxLength={500} {...form.bind('storageNotes')} />
        <Field label="Personal notes" optional as="textarea" rows={2} maxLength={500} {...form.bind('userNotes')} />
        <div className="flex items-center gap-5">
          <button className="btn" disabled={form.saving}>{medicine ? 'Save changes' : 'Add medicine'}</button>
          <Link to={medicine ? `/medicines/${medicine.id}` : '/medicines'}>Cancel</Link>
        </div>
      </form>
    </div>
  );
}
