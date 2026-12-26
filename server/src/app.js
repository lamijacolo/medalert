import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { engine } from 'express-handlebars';
import helmet from 'helmet';
import config from './config.js';
import { dashboard } from './controllers/medicineController.js';
import { showPharmacyList } from './controllers/pharmacyListController.js';
import { requireAdmin, requireAuth } from './middleware/auth.js';
import { errorHandler, unknownRoute } from './middleware/errorHandler.js';
import { createSession } from './middleware/session.js';
import adminRoutes from './routes/adminRoutes.js';
import articleRoutes from './routes/articleRoutes.js';
import authRoutes from './routes/authRoutes.js';
import medicineRoutes from './routes/medicineRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';

const folder = (path) => fileURLToPath(new URL(path, import.meta.url));
const clientBuild = folder('../../client/dist');

/** Builds the Express app without starting it, so tests can use it directly. */
export function createApp() {
  const app = express();
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        imgSrc: ["'self'", 'data:', 'https://images.unsplash.com'],
        upgradeInsecureRequests: null, // the app also has to work on http://localhost
      },
    },
  }));
  app.use(express.json({ limit: '100kb' }));

  app.engine('hbs', engine({ extname: '.hbs', defaultLayout: 'print' }));
  app.set('view engine', 'hbs');
  app.set('views', folder('../views'));

  // Hosting services put a proxy in front of the app. Secure cookies need to know that.
  if (config.cookieSecure) app.set('trust proxy', 1);
  app.use(['/api', '/pharmacy-list'], createSession());

  app.use('/api/auth', authRoutes);
  app.use('/api/articles', articleRoutes);
  app.get('/api/dashboard', requireAuth, dashboard);
  app.use('/api/medicines', requireAuth, medicineRoutes);
  app.use('/api/notifications', requireAuth, notificationRoutes);
  app.use('/api/admin', requireAuth, requireAdmin, adminRoutes);
  app.use('/api', unknownRoute);

  app.get('/pharmacy-list', showPharmacyList);
  app.use('/print', express.static(folder('../public')));

  // After `npm run build`, the same server also delivers the React app.
  if (existsSync(clientBuild)) {
    app.use(express.static(clientBuild));
    app.get('/{*path}', (req, res) => res.sendFile('index.html', { root: clientBuild }));
  }

  app.use(errorHandler);
  return app;
}
