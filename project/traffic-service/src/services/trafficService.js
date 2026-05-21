import axios from 'axios';
import { trafficRepository } from '../repositories/trafficRepository.js';

export const classifyTraffic = (density) => {
  if (density <= 5) return 'LOW';
  if (density <= 15) return 'MEDIUM';
  return 'HIGH';
};

export const trafficService = {
  async createZone(payload) {
    return trafficRepository.createZone({
      name: payload.name,
      density: payload.density || 0,
      level: classifyTraffic(payload.density || 0)
    });
  },

  async listZones() {
    return trafficRepository.findZones();
  },

  async analyze(io) {
    const zones = await trafficRepository.findZones();
    const positions = await this.fetchRecentVehiclePositions();
    const zoneCount = Math.max(zones.length, 1);
    const updates = [];

    for (const [index, zone] of zones.entries()) {
      const density = positions.filter((_, positionIndex) => positionIndex % zoneCount === index).length;
      const level = classifyTraffic(density);
      const updated = await trafficRepository.updateZone(zone, { density, level });
      updates.push(updated);

      if (level === 'HIGH') {
        await this.notifyHighTraffic(updated).catch((error) => {
          console.error('High traffic notification failed', error.message);
        });
      }
    }

    io?.emit('traffic:update', updates);
    return updates;
  },

  async notifyHighTraffic(zone) {
    await axios.post(`${process.env.NOTIFICATION_SERVICE_URL}/notifications/internal`, {
      title: 'High traffic detected',
      message: `Traffic congestion detected in ${zone.name}. Density: ${zone.density} vehicles.`,
      type: 'CRITICAL'
    }, {
      headers: { 'x-internal-service-token': process.env.INTERNAL_SERVICE_TOKEN }
    });
  },

  async fetchRecentVehiclePositions() {
    const response = await axios.get(`${process.env.VEHICLE_SERVICE_URL}/vehicles/positions/recent`, {
      headers: { 'x-internal-service-token': process.env.INTERNAL_SERVICE_TOKEN },
      params: { minutes: 2 }
    });
    return response.data;
  },

  async seedZones() {
    const zones = await trafficRepository.findZones();
    if (zones.length) return;

    for (const name of ['Downtown', 'North Avenue', 'Airport Road', 'University District']) {
      await trafficRepository.createZone({ name, density: 0, level: 'LOW' });
    }
  },

  startAnalyzer(io) {
    const interval = Number(process.env.TRAFFIC_ANALYSIS_INTERVAL_MS || 10000);
    setInterval(() => {
      this.analyze(io).catch((error) => console.error('Traffic analysis failed', error.message));
    }, interval);
  }
};
