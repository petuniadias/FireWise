import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Property = sequelize.define(
    'Property',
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
    },
    {
      tableName: 'properties',
      timestamps: true,
      underscored: true,
    }
  );

  Property.associate = (models) => {
    Property.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'user',
    });
  };

  return Property;
};