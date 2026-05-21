import axios from 'axios';
import { incidentRepository } from '../repositories/incidentRepository.js';

const notificationTypeByIncident = (incidentType) => (
  incidentType === 'CLOSED_ROAD' || incidentType === 'ACCIDENT' ? 'CRITICAL' : 'WARNING'
);

export const incidentService = {
  async create(payload, io) {
    const incident = await incidentRepository.create({
      type: payload.type,
      description: payload.description,
      status: 'REPORTED',
      zone: payload.zone
    });

    io?.emit('incident:created', incident);
    await this.notifyIncident(incident).catch((error) => {
      console.error('Incident notification failed', error.message);
    });

    return incident;
  },

  async updateStatus(id, status, io) {
    const incident = await incidentRepository.updateStatus(id, status);
    if (!incident) {
      const error = new Error('Incident not found');
      error.status = 404;
      throw error;
    }

    io?.emit('incident:updated', incident);
    return incident;
  },

  async findAll() {
    return incidentRepository.findAll();
  },

  async findById(id) {
    const incident = await incidentRepository.findById(id);
    if (!incident) {
      const error = new Error('Incident not found');
      error.status = 404;
      throw error;
    }
    return incident;
  },

  async notifyIncident(incident) {
    await axios.post(`${process.env.NOTIFICATION_SERVICE_URL}/notifications/internal`, {
      title: incident.type === 'CLOSED_ROAD' ? 'Road closed' : 'New incident reported',
      message: `${incident.type} reported in ${incident.zone}: ${incident.description}`,
      type: notificationTypeByIncident(incident.type)
    }, {
      headers: { 'x-internal-service-token': process.env.INTERNAL_SERVICE_TOKEN }
    });
  }
};
