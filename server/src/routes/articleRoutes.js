import { Router } from 'express';
import * as articles from '../controllers/articleController.js';
import { validate } from '../middleware/validate.js';
import { articleFilters, idParams } from '../validation/forms.js';

// Education is public, so people can learn without creating an account.
const router = Router();
router.get('/', validate({ query: articleFilters }), articles.list);
router.get('/categories', articles.categories);
router.get('/:id', validate({ params: idParams }), articles.detail);
export default router;
