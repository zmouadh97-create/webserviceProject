import { vehicleService } from '../services/vehicleService.js';

export const vehicleController = {
  async create(req, res, next) {
    try {
      const vehicle = await vehicleService.create(req.body);
      res.status(201).json(vehicle);
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const vehicle = await vehicleService.update(req.params.id, req.body);
      res.json(vehicle);
    } catch (error) {
      next(error);
    }
  },

  async remove(req, res, next) {
    try {
      res.json(await vehicleService.remove(req.params.id));
    } catch (error) {
      next(error);
    }
  },

  async findAll(req, res, next) {
    try {
      res.json(await vehicleService.findAll());
    } catch (error) {
      next(error);
    }
  },

  async findById(req, res, next) {
    try {
      res.json(await vehicleService.findById(req.params.id));
    } catch (error) {
      next(error);
    }
  },

  async positions(req, res, next) {
    try {
      res.json(await vehicleService.getPositions(req.params.id));
    } catch (error) {
      next(error);
    }
  },

  async createPosition(req, res, next) {
    try {
      res.status(201).json(await vehicleService.createPosition(
        req.params.id,
        req.body,
        req.app.get('io')
      ));
    } catch (error) {
      next(error);
    }
  },

  async recentPositions(req, res, next) {
    try {
      res.json(await vehicleService.getRecentPositions(req.query.minutes));
    } catch (error) {
      next(error);
    }
  }
};
