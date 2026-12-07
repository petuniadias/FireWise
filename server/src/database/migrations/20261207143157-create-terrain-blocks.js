export default {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('terrain_blocks', {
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

      item_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'items',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },

      state: {
        type: Sequelize.STRING,
      },

      fire_risk: {
        type: Sequelize.INTEGER,
        allowNull: false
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

    await queryInterface.addConstraint('terrain_blocks', {
      fields: ['fire_risk'],
      type: 'check',
      where: {
        fire_risk: { [Sequelize.Op.gte]: 0 },
      },
      name: 'terrain_blocks_fire_risk_non_negative',
    }),

    await queryInterface.addIndex('terrain_blocks', ['property_id'], {
      name: 'terrain_blocks_property_id_idx',
    });

    await queryInterface.addIndex('terrain_blocks', ['item_id'], {
      name: 'terrain_blocks_item_id_idx',
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('terrain_blocks');
  }
};
