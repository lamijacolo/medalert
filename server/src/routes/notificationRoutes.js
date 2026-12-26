import { Router } from 'express';
import * as notifications from '../controllers/notificationController.js';
import { validate } from '../middleware/validate.js';
import { idParams } from '../validation/forms.js';

const router = Router();
router.get('/', notifications.list);
router.patch('/read-all', notifications.markAllAsRead);
router.patch('/:id/read', validate({ params: idParams }), notifications.markAsRead);
export default router;
