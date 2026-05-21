import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Incident = sequelize.define('Incident', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  type: {
    type: DataTypes.ENUM('ACCIDENT', 'ROADWORK', 'CLOSED_ROAD', 'TRAFFIC_JAM'),
    allowNull: false
  },
  description: { type: DataTypes.TEXT, allowNull: false },
  status: {
    type: DataTypes.ENUM('REPORTED', 'IN_PROGRESS', 'RESOLVED'),
    allowNull: false,
    defaultValue: 'REPORTED'
  },
  zone: { type: DataTypes.STRING(120), allowNull: false }
}, {
  tableName: 'incidents'
});

