import { getDashboard } from '../services/dashboardService.js';
import * as medicineService from '../services/medicineService.js';

export async function dashboard(req, res) {
  res.json(await getDashboard(req.user.id));
}

export async function list(req, res) {
  res.json({ medicines: await medicineService.listMedicines(req.user.id, req.valid.query) });
}

export async function categories(req, res) {
  res.json({ categories: await medicineService.listCategories(req.user.id) });
}

export async function detail(req, res) {
  res.json({ medicine: await medicineService.getMedicineWithReminders(req.user.id, req.valid.params.id) });
}

export async function create(req, res) {
  res.status(201).json({ medicine: await medicineService.createMedicine(req.user.id, req.valid.body) });
}

export async function update(req, res) {
  const { params, body } = req.valid;
  res.json({ medicine: await medicineService.updateMedicine(req.user.id, params.id, body) });
}

export async function remove(req, res) {
  await medicineService.deleteMedicine(req.user.id, req.valid.params.id);
  res.status(204).end();
}
