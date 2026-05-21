import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Vehicle = sequelize.define('Vehicle', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  plateNumber: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  model: { type: DataTypes.STRING(120), allowNull: false },
  driverName: { type: DataTypes.STRING(120), allowNull: false },
  status: {
    type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'MAINTENANCE'),
    allowNull: false,
    defaultValue: 'ACTIVE'
  }
}, {
  tableName: 'vehicles'
});

