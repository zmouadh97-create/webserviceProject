import { Op } from 'sequelize';
import { TrafficZone } from '../models/TrafficZone.js';
import { VehiclePosition } from '../models/VehiclePosition.js';

export const trafficRepository = {
  createZone: (payload) => TrafficZone.create(payload),
  findZones: () => TrafficZone.findAll({ order: [['id', 'ASC']] }),
  updateZone: (zone, payload) => zone.update(payload),
  recentPositions: (minutes = 2) => VehiclePosition.findAll({
    where: {
      createdAt: {
        [Op.gte]: new Date(Date.now() - minutes * 60 * 1000)
      }
    },
    order: [['createdAt', 'DESC']]
  })
};

