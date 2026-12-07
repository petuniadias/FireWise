import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Item = sequelize.define(
    'Item',
    {
      // TODO - HENRIQUE
    },
    {
      tableName: 'items',
      timestamps: true,
      underscored: true,
    }
  );

  return Item;
};