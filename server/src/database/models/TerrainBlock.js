import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const TerrainBlock = sequelize.define(
    'TerrainBlock',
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
        references: {
          model: 'properties',
          key: 'id',
        },
      },
      item_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'items',
          key: 'id',
        },
      },
      state: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      fire_risk: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 0,
        },
      },
    },
    {
      tableName: 'terrain_blocks',
      timestamps: true,
      underscored: true,
    }
  );

  TerrainBlock.associate = (models) => {
    TerrainBlock.belongsTo(models.Property, {
      foreignKey: 'property_id',
      as: 'property',
    });
    TerrainBlock.belongsTo(models.Item, {
      foreignKey: 'item_id',
      as: 'item',
    });
  };

  return TerrainBlock;
};