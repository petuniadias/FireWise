import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const InventoryItem = sequelize.define(
    'InventoryItem',
    {
      // TODO - CHICO  
    },
    {
      tableName: 'inventory_items',
      timestamps: true,
      underscored: true,
    }
  );
  
  return InventoryItem;
  
};