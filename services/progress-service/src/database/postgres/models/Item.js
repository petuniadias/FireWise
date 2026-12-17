import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Item = sequelize.define(
    'Item',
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
      },
      description: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      price: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },
      purchasable: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      flammability: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      fire_resistance: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      tableName: 'items',
      timestamps: true,
      underscored: true,
    }
  );

  return Item;
};