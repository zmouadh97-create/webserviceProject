import { Incident } from '../models/Incident.js';

export const incidentRepository = {
  create: (payload) => Incident.create(payload),
  findAll: () => Incident.findAll({ order: [['createdAt', 'DESC']] }),
  findById: (id) => Incident.findByPk(id),
  updateStatus: async (id, status) => {
    const incident = await Incident.findByPk(id);
    if (!incident) return null;
    return incident.update({ status });
  }
};

