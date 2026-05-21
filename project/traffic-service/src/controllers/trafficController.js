import { trafficService } from '../services/trafficService.js';

export const trafficController = {
  async createZone(req, res, next) {
    try {
      res.status(201).json(await trafficService.createZone(req.body));
    } catch (error) {
      next(error);
    }
  },

  async listZones(req, res, next) {
    try {
      res.json(await trafficService.listZones());
    } catch (error) {
      next(error);
    }
  },

  async analyze(req, res, next) {
    try {
      res.json(await trafficService.analyze(req.app.get('io')));
    } catch (error) {
      next(error);
    }
  }
};

