import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const TerrainBlock = sequelize.define(
    'TerrainBlock',
    {
      // TODO - CHICO
    },
    {
      tableName: 'users',
      timestamps: true,
      underscored: true,
    }
  );

  return TerrainBlock;
};