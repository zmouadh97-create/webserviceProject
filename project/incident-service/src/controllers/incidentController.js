import { incidentService } from '../services/incidentService.js';

export const incidentController = {
  async create(req, res, next) {
    try {
      res.status(201).json(await incidentService.create(req.body, req.app.get('io')));
    } catch (error) {
      next(error);
    }
  },

  async updateStatus(req, res, next) {
    try {
      res.json(await incidentService.updateStatus(req.params.id, req.body.status, req.app.get('io')));
    } catch (error) {
      next(error);
    }
  },

  async findAll(req, res, next) {
    try {
      res.json(await incidentService.findAll());
    } catch (error) {
      next(error);
    }
  },

  async findById(req, res, next) {
    try {
      res.json(await incidentService.findById(req.params.id));
    } catch (error) {
      next(error);
    }
  }
};

