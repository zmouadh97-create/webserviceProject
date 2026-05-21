import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { incidentRoutes } from './routes/incidentRoutes.js';
import { errorHandler, notFound } from './middlewares/errorHandler.js';

export const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }));
  app.use(express.json());

  app.get('/health', (req, res) => res.json({ service: 'incident-service', status: 'UP' }));
  app.use('/', incidentRoutes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
};

