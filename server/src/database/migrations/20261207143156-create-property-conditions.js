export default {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('property_conditions', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true, 
      },

      property_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'properties',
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

    await queryInterface.addConstraint('property_conditions', {
      fields: ['wind', 'humidity'],
      type: 'check',
      where: {
        wind: { [Sequelize.Op.gte]: 0 },
        humidity: { [Sequelize.Op.gte]: 0 }
      },
      name: 'property_conditions_wind_and_humidity_non_negative'
    })

    await queryInterface.addIndex('property_conditions', ['property_id'], {
      name: 'property_conditions_property_id_idx',
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('property_conditions');
  }
};
