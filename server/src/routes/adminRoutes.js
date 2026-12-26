import { Router } from 'express';
import * as articles from '../controllers/articleController.js';
import { validate } from '../middleware/validate.js';
import { articleForm, categoryForm, idParams } from '../validation/forms.js';

const router = Router();
router.get('/articles', articles.adminList);
router.post('/articles', validate({ body: articleForm }), articles.create);
router.get('/articles/:id', validate({ params: idParams }), articles.adminDetail);
router.put('/articles/:id', validate({ params: idParams, body: articleForm }), articles.update);
router.delete('/articles/:id', validate({ params: idParams }), articles.remove);
router.post('/categories', validate({ body: categoryForm }), articles.createCategory);
router.put('/categories/:id', validate({ params: idParams, body: categoryForm }), articles.updateCategory);
router.delete('/categories/:id', validate({ params: idParams }), articles.removeCategory);
export default router;
