import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Tag = sequelize.define(
    'Tag',
    {
      // TODO - HENRIQUE
    },
    {
      tableName: 'tags',
      timestamps: true,
      underscored: true,
    }
  );

  return Tag;
};