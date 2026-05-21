import { Router } from 'express';
import { incidentController } from '../controllers/incidentController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';
import { createIncidentSchema, updateIncidentStatusSchema } from '../validators/incidentValidator.js';

export const incidentRoutes = Router();

incidentRoutes.use(authenticate);
incidentRoutes.get('/incidents', incidentController.findAll);
incidentRoutes.get('/incidents/:id', incidentController.findById);
incidentRoutes.post('/incidents', validate(createIncidentSchema), incidentController.create);
incidentRoutes.patch('/incidents/:id/status', validate(updateIncidentStatusSchema), incidentController.updateStatus);

