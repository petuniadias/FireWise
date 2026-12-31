import { DEMO_USER_ID } from "../../../../../shared/database/demo.js";

// Os item_id são os dos primeiros itens criados pelo seed do catalog-service.
const ITEM = { CORK_OAK: 1, EUCALYPTUS: 3, FIREBREAK: 6 };

export default {
  async up(queryInterface) {
    const [{ id: property_id }] = await queryInterface.bulkInsert(
      "properties",
      [{ user_id: DEMO_USER_ID, coins: 500 }],
      { returning: ["id"] }
    );

    await queryInterface.bulkInsert("property_conditions", [
      { property_id, wind: 20, temperature: 25, humidity: 50 },
    ]);
    await queryInterface.bulkInsert("terrain_blocks", [
      { property_id, item_id: ITEM.CORK_OAK, state: "clean", fire_risk: 0 },
      { property_id, item_id: ITEM.EUCALYPTUS, state: "dry", fire_risk: 8 },
      { property_id, item_id: ITEM.FIREBREAK, state: "clean", fire_risk: 0 },
    ]);
    await queryInterface.bulkInsert("inventory_items", [
      { property_id, item_id: ITEM.CORK_OAK, quantity: 2 },
      { property_id, item_id: ITEM.FIREBREAK, quantity: 1 },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("properties", { user_id: DEMO_USER_ID });
  },
};
