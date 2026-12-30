import { Sequelize } from "sequelize";
import defineBadge from "./Badge.js";
import defineUserBadge from "./UserBadge.js";

const sequelize = new Sequelize(process.env.DATABASE_URL, { logging: false });
const db = { sequelize, Badge: defineBadge(sequelize), UserBadge: defineUserBadge(sequelize) };

db.Badge.associate?.(db);
db.UserBadge.associate?.(db);

export default db;
