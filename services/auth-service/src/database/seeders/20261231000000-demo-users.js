import { hashPassword } from '../../utils/password.js';
import { ROLES } from '../../../../../shared/auth/index.js';
import { DEMO_USER_ID } from '../../../../../shared/database/demo.js';

const ADMIN_ID = '22222222-2222-4222-8222-222222222222';

export default {
  async up(queryInterface) {
    await queryInterface.bulkInsert('users', [
      {
        id: ADMIN_ID,
        email: (process.env.ADMIN_EMAIL || 'admin@firewise.pt').toLowerCase(),
        password_hash: await hashPassword(process.env.ADMIN_PASSWORD || 'admin12345'),
        role: ROLES.ADMIN,
        coins: 0,
      },
      {
        id: DEMO_USER_ID,
        email: 'demo@firewise.pt',
        password_hash: await hashPassword(process.env.DEMO_PASSWORD || 'demo12345'),
        role: ROLES.PLAYER,
        coins: 500,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', { id: [ADMIN_ID, DEMO_USER_ID] });
  },
};
