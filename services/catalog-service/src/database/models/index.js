import { Sequelize } from 'sequelize';
import defineItem from './Item.js';
import defineTag from './Tag.js';
import defineItemTag from './ItemTag.js';

const sequelize = new Sequelize(process.env.DATABASE_URL, { dialect: 'postgres', logging: false });

export const Item = defineItem(sequelize);
export const Tag = defineTag(sequelize);
export const ItemTag = defineItemTag(sequelize);

const models = { Item, Tag, ItemTag };
Object.values(models).forEach((model) => model.associate?.(models));

export { sequelize };
