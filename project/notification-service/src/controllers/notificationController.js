import { notificationService } from '../services/notificationService.js';

export const notificationController = {
  async create(req, res, next) {
    try {
      res.status(201).json(await notificationService.create(req.body, req.app.get('io')));
    } catch (error) {
      next(error);
    }
  },

  async findAll(req, res, next) {
    try {
      res.json(await notificationService.findAll());
    } catch (error) {
      next(error);
    }
  },

  async markAsRead(req, res, next) {
    try {
      res.json(await notificationService.markAsRead(req.params.id, req.app.get('io')));
    } catch (error) {
      next(error);
    }
  }
};

