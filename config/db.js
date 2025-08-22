import { Sequelize } from 'sequelize';
import { dbConfig } from './config.js';

const config = dbConfig['development'];

export const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    dialect: config.dialect,
    logging: false, 
  }
);

export default sequelize;
