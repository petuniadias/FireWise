export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user_badges', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
      },
      badge_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'badges',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
    });

    await queryInterface.addConstraint('user_badges', {
      fields: ['user_id', 'badge_id'],
      type: 'unique',
      name: 'user_badges_user_id_badge_id_unique',
    });

    await queryInterface.addIndex('user_badges', ['user_id'], {
      name: 'user_badges_user_id_idx',
    });

    await queryInterface.addIndex('user_badges', ['badge_id'], {
      name: 'user_badges_badge_id_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('user_badges');
  },
};