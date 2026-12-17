import { Sequelize } from 'sequelize';
import defineUser from './User.js';

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      logging: false,
    })
  : new Sequelize(
      process.env.POSTGRES_DB || 'firewise_auth',
      process.env.POSTGRES_USER || 'firewise',
      process.env.POSTGRES_PASSWORD || '',
      {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT || 5432),
        dialect: 'postgres',
        logging: false,
      }
    );

const User = defineUser(sequelize);
const models = { User };

Object.values(models).forEach((model) => {
  if (model && typeof model.associate === 'function') {
    model.associate(models);
  }
});

export { sequelize, User };
export default models;