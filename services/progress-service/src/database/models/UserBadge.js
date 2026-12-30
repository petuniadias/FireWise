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
      },
      badge_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: 'user_badges',
      timestamps: true,
      underscored: true,
      indexes: [
        {
          unique: true,
          fields: ['user_id', 'badge_id'],
          name: 'user_badges_user_id_badge_id_unique',
        },
        {
          fields: ['user_id'],
          name: 'user_badges_user_id_idx',
        },
        {
          fields: ['badge_id'],
          name: 'user_badges_badge_id_idx',
        },
      ],
    }
  );

  UserBadge.associate = (models) => {
    UserBadge.belongsTo(models.Badge, {
      foreignKey: 'badge_id',
      as: 'badge',
    });
  };

  return UserBadge;
};