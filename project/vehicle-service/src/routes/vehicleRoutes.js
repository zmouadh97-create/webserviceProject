import { Router } from 'express';
import { vehicleController } from '../controllers/vehicleController.js';
import { authenticate, authorize } from '../middlewares/authMiddleware.js';
import { authenticateInternalService } from '../middlewares/internalAuth.js';
import { validate } from '../middlewares/validate.js';
import { createPositionSchema, createVehicleSchema, updateVehicleSchema } from '../validators/vehicleValidator.js';

export const vehicleRoutes = Router();

vehicleRoutes.get('/vehicles/positions/recent', authenticateInternalService, vehicleController.recentPositions);

vehicleRoutes.use(authenticate);
vehicleRoutes.get('/vehicles', vehicleController.findAll);
vehicleRoutes.get('/vehicles/:id', vehicleController.findById);
vehicleRoutes.get('/vehicles/:id/positions', vehicleController.positions);
vehicleRoutes.post('/vehicles/:id/positions', validate(createPositionSchema), vehicleController.createPosition);
vehicleRoutes.post('/vehicles', authorize('ADMIN'), validate(createVehicleSchema), vehicleController.create);
vehicleRoutes.put('/vehicles/:id', authorize('ADMIN'), validate(updateVehicleSchema), vehicleController.update);
vehicleRoutes.delete('/vehicles/:id', authorize('ADMIN'), vehicleController.remove);
