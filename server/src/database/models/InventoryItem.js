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
        unique: true,
        references: {
          model: 'properties',
          key: 'id',
        },
      },
      item_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references: {
          model: 'items',
          key: 'id',
        },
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
    }
  );

  InventoryItem.associate = (models) => {
    InventoryItem.belongsTo(models.Property, {
      foreignKey: 'property_id',
      as: 'property',
    });
    InventoryItem.belongsTo(models.Item, {
      foreignKey: 'item_id',
      as: 'item',
    });
  };
  
  return InventoryItem;
};