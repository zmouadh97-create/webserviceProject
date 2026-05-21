import { Router } from 'express';
import { trafficController } from '../controllers/trafficController.js';
import { authenticate, authorize } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';
import { createZoneSchema } from '../validators/trafficValidator.js';

export const trafficRoutes = Router();

trafficRoutes.use(authenticate);
trafficRoutes.get('/traffic-zones', trafficController.listZones);
trafficRoutes.post('/traffic-zones', authorize('ADMIN'), validate(createZoneSchema), trafficController.createZone);
trafficRoutes.post('/traffic-zones/analyze', trafficController.analyze);

