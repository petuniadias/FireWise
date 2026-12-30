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
      },
      item_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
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
      indexes: [
        {
          fields: ['property_id'],
          name: 'terrain_blocks_property_id_idx',
        },
        {
          fields: ['item_id'],
          name: 'terrain_blocks_item_id_idx',
        },
      ],
    }
  );

  TerrainBlock.associate = (models) => {
    TerrainBlock.belongsTo(models.Property, {
      foreignKey: 'property_id',
      as: 'property',
    });
  };

  return TerrainBlock;
};