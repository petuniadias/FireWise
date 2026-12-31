import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const ItemTag = sequelize.define(
    'ItemTag',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      item_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'items',
          key: 'id',
        },
      },
      tag_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'tags',
          key: 'id',
        },
      },
    },
    {
      tableName: 'item_tags',
      timestamps: true,
      underscored: true,
      indexes: [
        {
          unique: true,
          fields: ['item_id', 'tag_id'],
          name: 'item_tags_item_id_tag_id_unique',
        },
      ],
    }
  );

  ItemTag.associate = (models) => {
    ItemTag.belongsTo(models.Item, {
      foreignKey: 'item_id',
      as: 'item',
    });
    ItemTag.belongsTo(models.Tag, {
      foreignKey: 'tag_id',
      as: 'tag',
    });
  };

  return ItemTag;
};
