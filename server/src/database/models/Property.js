import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Property = sequelize.define(
    'Property',
    {
      // TODO - HENRIQUE
    },
    {
      tableName: 'properties',
      timestamps: true,
      underscored: true,
    }
  );

  return Property;
};