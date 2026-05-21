import { Vehicle } from '../models/Vehicle.js';
import { VehiclePosition } from '../models/VehiclePosition.js';
import { Op } from 'sequelize';

export const vehicleRepository = {
  create: (payload) => Vehicle.create(payload),
  update: async (id, payload) => {
    const vehicle = await Vehicle.findByPk(id);
    if (!vehicle) return null;
    return vehicle.update(payload);
  },
  remove: async (id) => {
    const deleted = await Vehicle.destroy({ where: { id } });
    return deleted > 0;
  },
  findById: (id) => Vehicle.findByPk(id, {
    include: [{ model: VehiclePosition, as: 'positions', limit: 1, order: [['createdAt', 'DESC']] }]
  }),
  findAll: () => Vehicle.findAll({ order: [['id', 'ASC']] }),
  findActive: () => Vehicle.findAll({ where: { status: 'ACTIVE' } }),
  createPosition: (payload) => VehiclePosition.create(payload),
  positionsByVehicle: (vehicleId, limit = 100) => VehiclePosition.findAll({
    where: { vehicleId },
    order: [['createdAt', 'DESC']],
    limit
  }),
  recentPositions: (minutes = 2) => VehiclePosition.findAll({
    where: {
      createdAt: {
        [Op.gte]: new Date(Date.now() - minutes * 60 * 1000)
      }
    },
    order: [['createdAt', 'DESC']]
  }),
  latestPosition: (vehicleId) => VehiclePosition.findOne({
    where: { vehicleId },
    order: [['createdAt', 'DESC']]
  })
};
