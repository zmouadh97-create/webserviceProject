import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { authRoutes } from './routes/authRoutes.js';
import { errorHandler, notFound } from './middlewares/errorHandler.js';
import { sanitizeRequest } from './middlewares/sanitize.js';

export const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }));
  app.use(express.json());
  app.use(sanitizeRequest);

  app.get('/health', (req, res) => res.json({ service: 'auth-service', status: 'UP' }));
  app.use('/', authRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
};
