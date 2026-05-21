import { authService } from '../services/authService.js';

export const authController = {
  async register(req, res, next) {
    try {
      const result = await authService.register(req.body);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  },

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);
      res.json(result);
    } catch (error) {
      next(error);
    }
  },

  async createUser(req, res, next) {
    try {
      const result = await authService.createUser(req.body);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  },

  async profile(req, res, next) {
    try {
      const user = await authService.profile(req.user.id);
      res.json(user);
    } catch (error) {
      next(error);
    }
  }
};
