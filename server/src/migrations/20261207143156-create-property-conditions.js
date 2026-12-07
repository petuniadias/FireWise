export default {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('propertyConditions', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true, 
      },

      propertyId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'property',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },

      wind: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },

      temperature: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },

      humidity: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },

      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },

      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('propertyConditions');
  }
};
