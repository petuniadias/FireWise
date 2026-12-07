import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Badge = sequelize.define(
    'Badge',
    {
      // TODO - HENRIQUE
    },
    {
      tableName: 'badge',
      timestamps: true,
      underscored: true,
    }
  );

  return Badge;
};