import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const PropertyCondition = sequelize.define(
    'PropertyCondition',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      property_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      wind: {
        type: DataTypes.FLOAT,
        allowNull: false,
        validate: {
          min: 0,
        },
      },
      temperature: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },
      humidity: {
        type: DataTypes.FLOAT,
        allowNull: false,
        validate: {
          min: 0,
        },
      },
    },
    {
      tableName: 'property_conditions',
      timestamps: true,
      underscored: true,
      indexes: [
        {
          fields: ['property_id'],
          name: 'property_conditions_property_id_idx',
        },
      ],
    }
  );

  PropertyCondition.associate = (models) => {
    PropertyCondition.belongsTo(models.Property, {
      foreignKey: 'property_id',
      as: 'property',
    });
  };

  return PropertyCondition;
};