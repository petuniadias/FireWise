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
      },
    },
    {
      tableName: 'badges',
      timestamps: true,
      underscored: true,
    }
  );

  Badge.associate = (models) => {
    Badge.belongsToMany(models.User, {
      through: models.UserBadge,
      foreignKey: 'badge_id',
      otherKey: 'user_id',
      as: 'users',
    });
  };

  return Badge;
};