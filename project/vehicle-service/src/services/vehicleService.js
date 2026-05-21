import { vehicleRepository } from '../repositories/vehicleRepository.js';

const randomAround = (value, amplitude) => Number((Number(value) + ((Math.random() - 0.5) * amplitude)).toFixed(7));

const toVehicleDto = async (vehicle) => {
  const json = vehicle.toJSON ? vehicle.toJSON() : vehicle;
  const latestPosition = await vehicleRepository.latestPosition(json.id);
  return {
    ...json,
    latestPosition
  };
};

export const vehicleService = {
  async create(payload) {
    return vehicleRepository.create(payload);
  },

  async update(id, payload) {
    const vehicle = await vehicleRepository.update(id, payload);
    if (!vehicle) {
      const error = new Error('Vehicle not found');
      error.status = 404;
      throw error;
    }
    return vehicle;
  },

  async remove(id) {
    const removed = await vehicleRepository.remove(id);
    if (!removed) {
      const error = new Error('Vehicle not found');
      error.status = 404;
      throw error;
    }
    return { deleted: true };
  },

  async findAll() {
    const vehicles = await vehicleRepository.findAll();
    return Promise.all(vehicles.map(toVehicleDto));
  },

  async findById(id) {
    const vehicle = await vehicleRepository.findById(id);
    if (!vehicle) {
      const error = new Error('Vehicle not found');
      error.status = 404;
      throw error;
    }
    return toVehicleDto(vehicle);
  },

  async getPositions(vehicleId) {
    return vehicleRepository.positionsByVehicle(vehicleId);
  },

  async createPosition(vehicleId, payload, io) {
    const vehicle = await vehicleRepository.findById(vehicleId);
    if (!vehicle) {
      const error = new Error('Vehicle not found');
      error.status = 404;
      throw error;
    }

    const position = await vehicleRepository.createPosition({
      vehicleId,
      latitude: payload.latitude,
      longitude: payload.longitude,
      speed: payload.speed
    });

    io?.emit('vehicle:position', { vehicle, position });
    return position;
  },

  async getRecentPositions(minutes) {
    return vehicleRepository.recentPositions(Number(minutes || 2));
  },

  async seedVehicles() {
    const existing = await vehicleRepository.findAll();
    if (existing.length) return;

    const demoVehicles = [
      { plateNumber: 'TUN-1001', model: 'Toyota Prius', driverName: 'Amine Trabelsi', status: 'ACTIVE' },
      { plateNumber: 'TUN-2042', model: 'Renault Clio', driverName: 'Sarra Ben Ali', status: 'ACTIVE' },
      { plateNumber: 'TUN-8845', model: 'Peugeot Partner', driverName: 'Youssef Mansour', status: 'ACTIVE' }
    ];

    for (const vehicle of demoVehicles) {
      const created = await vehicleRepository.create(vehicle);
      await vehicleRepository.createPosition({
        vehicleId: created.id,
        latitude: 36.8065 + Math.random() * 0.03,
        longitude: 10.1815 + Math.random() * 0.03,
        speed: 20 + Math.random() * 30
      });
    }
  },

  startGpsSimulation(io) {
    const interval = Number(process.env.GPS_INTERVAL_MS || 5000);
    setInterval(async () => {
      try {
        const vehicles = await vehicleRepository.findActive();
        for (const vehicle of vehicles) {
          const latest = await vehicleRepository.latestPosition(vehicle.id);
          const baseLatitude = latest?.latitude || 36.8065;
          const baseLongitude = latest?.longitude || 10.1815;
          const position = await vehicleRepository.createPosition({
            vehicleId: vehicle.id,
            latitude: randomAround(baseLatitude, 0.006),
            longitude: randomAround(baseLongitude, 0.006),
            speed: Number((15 + Math.random() * 55).toFixed(2))
          });

          io.emit('vehicle:position', {
            vehicle,
            position
          });
        }
      } catch (error) {
        console.error('GPS simulation failed', error.message);
      }
    }, interval);
  }
};
