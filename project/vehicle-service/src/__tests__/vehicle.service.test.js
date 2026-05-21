import { jest, describe, expect, test, beforeEach } from '@jest/globals';

const createPosition = jest.fn();
const findById = jest.fn();

jest.unstable_mockModule('../repositories/vehicleRepository.js', () => ({
  vehicleRepository: {
    createPosition,
    findById,
    recentPositions: jest.fn(),
    positionsByVehicle: jest.fn()
  }
}));

const { vehicleService } = await import('../services/vehicleService.js');

describe('vehicleService', () => {
  beforeEach(() => {
    createPosition.mockReset();
    findById.mockReset();
  });

  test('records a manual GPS position and emits a live event', async () => {
    const vehicle = { id: 7, plateNumber: 'TUN-7000' };
    const position = { id: 10, vehicleId: 7, latitude: 36.8, longitude: 10.1, speed: 45 };
    const io = { emit: jest.fn() };

    findById.mockResolvedValue(vehicle);
    createPosition.mockResolvedValue(position);

    const result = await vehicleService.createPosition(7, {
      latitude: 36.8,
      longitude: 10.1,
      speed: 45
    }, io);

    expect(result).toBe(position);
    expect(createPosition).toHaveBeenCalledWith({
      vehicleId: 7,
      latitude: 36.8,
      longitude: 10.1,
      speed: 45
    });
    expect(io.emit).toHaveBeenCalledWith('vehicle:position', { vehicle, position });
  });

  test('fails when vehicle does not exist', async () => {
    findById.mockResolvedValue(null);

    await expect(vehicleService.createPosition(999, {
      latitude: 36.8,
      longitude: 10.1,
      speed: 45
    })).rejects.toMatchObject({ status: 404 });
  });
});
