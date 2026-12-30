import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const InventoryItem = sequelize.define(
    'InventoryItem',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      property_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      item_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        validate: {
          min: 0,
        },
      },
    },
    {
      tableName: 'inventory_items',
      timestamps: true,
      underscored: true,
      indexes: [
        {
          unique: true,
          fields: ['property_id', 'item_id'],
          name: 'inventory_items_property_id_item_id_unique',
        },
        {
          fields: ['item_id'],
          name: 'inventory_items_item_id_idx',
        },
      ],
    }
  );

  InventoryItem.associate = (models) => {
    InventoryItem.belongsTo(models.Property, {
      foreignKey: 'property_id',
      as: 'property',
    });
  };

  return InventoryItem;
};