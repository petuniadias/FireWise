import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const UserBadges = sequelize.define(
    'UserBadges',
    {
      // TODO - HENRIQUE
    },
    {
      tableName: 'user_badges',
      timestamps: true,
      underscored: true,
    }
  );
};