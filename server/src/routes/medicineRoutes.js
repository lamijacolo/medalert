import { Router } from 'express';
import * as medicines from '../controllers/medicineController.js';
import { validate } from '../middleware/validate.js';
import { idParams, medicineForm, medicineFilters } from '../validation/forms.js';

const router = Router();
router.get('/', validate({ query: medicineFilters }), medicines.list);
router.post('/', validate({ body: medicineForm }), medicines.create);
router.get('/categories', medicines.categories);
router.get('/:id', validate({ params: idParams }), medicines.detail);
router.put('/:id', validate({ params: idParams, body: medicineForm }), medicines.update);
router.delete('/:id', validate({ params: idParams }), medicines.remove);
export default router;
