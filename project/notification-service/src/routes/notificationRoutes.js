import { Router } from 'express';
import { notificationController } from '../controllers/notificationController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { authenticateInternalService } from '../middlewares/internalAuth.js';
import { validate } from '../middlewares/validate.js';
import { createNotificationSchema } from '../validators/notificationValidator.js';

export const notificationRoutes = Router();

notificationRoutes.post(
  '/notifications/internal',
  authenticateInternalService,
  validate(createNotificationSchema),
  notificationController.create
);
notificationRoutes.use(authenticate);
notificationRoutes.get('/notifications', notificationController.findAll);
notificationRoutes.post('/notifications', validate(createNotificationSchema), notificationController.create);
notificationRoutes.patch('/notifications/:id/read', notificationController.markAsRead);
