import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Tag = sequelize.define(
    'Tag',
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
    },
    {
      tableName: 'tags',
      timestamps: true,
      underscored: true,
    }
  );

  Tag.associate = (models) => {
    Tag.belongsToMany(models.Item, {
      through: models.ItemTag,
      foreignKey: 'tag_id',
      otherKey: 'item_id',
      as: 'items',
    });
  };

  return Tag;
};
