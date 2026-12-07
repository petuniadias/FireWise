export default {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('badges', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },

      name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },

      image: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      level: {
        type: Sequelize.INTEGER,
        allowNull: false,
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

    await queryInterface.addConstraint('badges', {
      fields: ['level'],
      type: Sequelize.check ?? 'check',
      where: {
        level: { [Sequelize.Op.gte]: 1 },
      },
      name: 'badges_level_positive',
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('badges');
  }
};
