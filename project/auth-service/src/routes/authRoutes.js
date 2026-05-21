import { Router } from 'express';
import { authController } from '../controllers/authController.js';
import { authenticate, authorize } from '../middlewares/authMiddleware.js';
import { authLimiter } from '../middlewares/rateLimit.js';
import { validate } from '../middlewares/validate.js';
import { createUserSchema, loginSchema, registerSchema } from '../validators/authValidator.js';

export const authRoutes = Router();

authRoutes.post('/register', authLimiter, validate(registerSchema), authController.register);
authRoutes.post('/login', authLimiter, validate(loginSchema), authController.login);
authRoutes.get('/profile', authenticate, authController.profile);
authRoutes.post('/users', authenticate, authorize('ADMIN'), validate(createUserSchema), authController.createUser);
