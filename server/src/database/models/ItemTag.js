import { DataTypes } from 'sequelize';

export default (sequelize) => {
  return sequelize.define(
    'ItemTag',
    {
      // TODO - CHICO
    },
    {
      tableName: 'item_tags',
      timestamps: true,
      underscored: true,
    }
  );
};