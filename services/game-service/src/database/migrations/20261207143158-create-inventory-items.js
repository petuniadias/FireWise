export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('inventory_items', {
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
        onDelete: 'CASCADE',
      },
      item_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1,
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

    await queryInterface.addConstraint('inventory_items', {
      fields: ['quantity'],
      type: 'check',
      where: {
        quantity: { [Sequelize.Op.gte]: 0 },
      },
      name: 'inventory_items_quantity_non_negative',
    });

    await queryInterface.addConstraint('inventory_items', {
      fields: ['property_id', 'item_id'],
      type: 'unique',
      name: 'inventory_items_property_id_item_id_unique',
    });

    await queryInterface.addIndex('inventory_items', ['item_id'], {
      name: 'inventory_items_item_id_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('inventory_items');
  },
};