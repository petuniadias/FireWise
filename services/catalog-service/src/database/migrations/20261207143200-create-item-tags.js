export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('item_tags', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      item_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'items',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      tag_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'tags',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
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

    await queryInterface.addConstraint('item_tags', {
      fields: ['item_id', 'tag_id'],
      type: 'unique',
      name: 'item_tags_item_id_tag_id_unique',
    });

    await queryInterface.addIndex('item_tags', ['tag_id'], {
      name: 'item_tags_tag_id_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('item_tags');
  },
};