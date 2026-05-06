import 'dotenv/config';
import { testConnection, sequelize } from './database.js';

await testConnection();
await sequelize.close();
