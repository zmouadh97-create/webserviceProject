import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import { Vehicle } from './Vehicle.js';

export const VehiclePosition = sequelize.define('VehiclePosition', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  vehicleId: { type: DataTypes.INTEGER, allowNull: false },
  latitude: { type: DataTypes.DECIMAL(10, 7), allowNull: false },
  longitude: { type: DataTypes.DECIMAL(10, 7), allowNull: false },
  speed: { type: DataTypes.DECIMAL(5, 2), allowNull: false }
}, {
  tableName: 'vehicle_positions'
});

Vehicle.hasMany(VehiclePosition, { foreignKey: 'vehicleId', as: 'positions', onDelete: 'CASCADE' });
VehiclePosition.belongsTo(Vehicle, { foreignKey: 'vehicleId', as: 'vehicle' });

