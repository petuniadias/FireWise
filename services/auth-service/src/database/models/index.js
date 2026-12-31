import { Sequelize } from 'sequelize';
import defineUser from './User.js';

const sequelize = new Sequelize(process.env.DATABASE_URL, { dialect: 'postgres', logging: false });

export const User = defineUser(sequelize);
export { sequelize };
