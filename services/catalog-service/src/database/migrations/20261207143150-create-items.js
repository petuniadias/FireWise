export default {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('items', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true, 
      },

      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      description: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      type: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      price: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },

      purchasable: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },

      flammability: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      
      fire_resistance: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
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

    await queryInterface.addConstraint('items', {
      fields: ['price'],
      type: 'check',
      where: {
        price: { [Sequelize.Op.gte]: 0 },
      },
      name: 'items_price_non_negative',
    });

    await queryInterface.addConstraint('items', {
      fields: ['flammability'],
      type: 'check',
      where: {
        flammability: { [Sequelize.Op.gte]: 0 },
      },
      name: 'items_flammability_non_negative',
    });

    await queryInterface.addConstraint('items', {
      fields: ['fire_resistance'],
      type: 'check',
      where: {
        fire_resistance: { [Sequelize.Op.gte]: 0 },
      },
      name: 'items_fire_resistance_non_negative',
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('items');
  }
};
