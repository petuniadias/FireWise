import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Property = sequelize.define(
    'Property',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
      },
      coins: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      tableName: 'properties',
      timestamps: true,
      underscored: true,
    }
  );

  Property.associate = (models) => {
    if (models.PropertyCondition) {
      Property.hasMany(models.PropertyCondition, {
        foreignKey: 'property_id',
        as: 'conditions',
      });
    }
    Property.hasMany(models.TerrainBlock, {
      foreignKey: 'property_id',
      as: 'terrainBlocks',
    });
    Property.hasMany(models.InventoryItem, {
      foreignKey: 'property_id',
      as: 'inventoryItems',
    });
  };

  return Property;
};