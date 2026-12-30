import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Badge = sequelize.define(
    'Badge',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      image: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      level: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 1,
        },
      },
    },
    {
      tableName: 'badges',
      timestamps: true,
      underscored: true,
    }
  );

  Badge.associate = (models) => {
    if (models.UserBadge) {
      Badge.hasMany(models.UserBadge, {
        foreignKey: 'badge_id',
        as: 'userBadges',
      });
    }
  };

  return Badge;
};