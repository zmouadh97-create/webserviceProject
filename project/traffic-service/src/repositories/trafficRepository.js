import { TrafficZone } from '../models/TrafficZone.js';

export const trafficRepository = {
  createZone: (payload) => TrafficZone.create(payload),
  findZones: () => TrafficZone.findAll({ order: [['id', 'ASC']] }),
  updateZone: (zone, payload) => zone.update(payload)
};
