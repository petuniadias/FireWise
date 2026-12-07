import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const UserBadge = sequelize.define(
    'UserBadge',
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
        references: {
          model: 'users',
          key: 'id',
        },
      },
      badge_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references: {
          model: 'badges',
          key: 'id',
        },
      },
    },
    {
      tableName: 'user_badges',
      timestamps: true,
      underscored: true,
    }
  );

  UserBadge.associate = (models) => {
    UserBadge.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'user',
    });
    UserBadge.belongsTo(models.Badge, {
      foreignKey: 'badge_id',
      as: 'badge',
    });
  };

  return UserBadge;
};