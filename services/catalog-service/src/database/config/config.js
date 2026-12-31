// Usado apenas pelo sequelize-cli. Em execução, cada serviço migra a sua base de dados ao arrancar.
import 'dotenv/config';

const config = {
  use_env_variable: 'DATABASE_URL',
  dialect: 'postgres',
  seederStorage: 'sequelize',
};

export default { development: config, production: config };
