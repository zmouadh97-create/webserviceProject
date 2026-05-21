import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const TrafficZone = sequelize.define('TrafficZone', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(120), allowNull: false, unique: true },
  density: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  level: {
    type: DataTypes.ENUM('LOW', 'MEDIUM', 'HIGH'),
    allowNull: false,
    defaultValue: 'LOW'
  }
}, {
  tableName: 'traffic_zones'
});

