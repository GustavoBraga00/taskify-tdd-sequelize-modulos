import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const TaskAssignment = sequelize.define('TaskAssignment', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  permission: { type: DataTypes.ENUM('viewer', 'editor', 'owner'), defaultValue: 'viewer' }
});
