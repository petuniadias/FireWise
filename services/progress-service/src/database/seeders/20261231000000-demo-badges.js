import { DEMO_USER_ID } from "../../../../../shared/database/demo.js";

const BADGES = [
  { name: "Forest Guardian", image: "/fire.png", level: 1 },
  { name: "Firefighter", image: "/fire.png", level: 1 },
  { name: "Prevention Expert", image: "/fire.png", level: 2 },
];

export default {
  async up(queryInterface) {
    const badges = await queryInterface.bulkInsert("badges", BADGES, { returning: ["id"] });
    await queryInterface.bulkInsert("user_badges", [{ user_id: DEMO_USER_ID, badge_id: badges[0].id }]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("user_badges", { user_id: DEMO_USER_ID });
    await queryInterface.bulkDelete("badges", { name: BADGES.map((badge) => badge.name) });
  },
};
