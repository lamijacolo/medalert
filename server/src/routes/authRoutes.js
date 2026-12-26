import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import config from '../config.js';
import * as auth from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { loginForm, registerForm } from '../validation/forms.js';

// Slows down password guessing. Successful logins are not counted.
const limitAttempts = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  skip: () => config.isTest,
  skipSuccessfulRequests: true,
  message: { error: { message: 'Too many attempts. Try again in 15 minutes.' } },
});

const router = Router();
router.post('/register', limitAttempts, validate({ body: registerForm }), auth.register);
router.post('/login', limitAttempts, validate({ body: loginForm }), auth.login);
router.post('/logout', auth.logout);
router.get('/me', requireAuth, auth.me);
export default router;
