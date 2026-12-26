import { listMedicines } from '../services/medicineService.js';
import { STATUS } from '../services/expiryService.js';
import * as users from '../repositories/userRepository.js';
import { formatDate, getToday } from '../utils/dates.js';

/** A page for printing, rendered on the server with Handlebars. */
export async function showPharmacyList(req, res) {
  const user = req.session.userId && (await users.findById(req.session.userId));
  if (!user) return res.redirect('/login');

  const medicines = await listMedicines(user.id, { status: STATUS.EXPIRED });
  res.render('pharmacy-list', {
    title: 'List for the pharmacy',
    today: formatDate(getToday()),
    medicines: medicines.map(({ name, quantity, expiryDate }) => ({
      name,
      quantity: quantity ?? '',
      expiryDate: formatDate(expiryDate),
    })),
  });
}
