const ITEMS = [
  {
    name: "Cork Oak",
    description: "Native tree with fire-resistant bark.",
    type: "vegetation",
    price: 50,
    purchasable: true,
    flammability: 2,
    fire_resistance: 8,
    tags: [
      "native",
      "fire-resistant"
    ]
  },
  {
    name: "Strawberry Tree",
    description: "Native shrub that recovers well after a fire.",
    type: "vegetation",
    price: 30,
    purchasable: true,
    flammability: 3,
    fire_resistance: 6,
    tags: [
      "native",
      "fire-resistant"
    ]
  },
  {
    name: "Eucalyptus",
    description: "Grows fast but burns easily.",
    type: "vegetation",
    price: 15,
    purchasable: true,
    flammability: 9,
    fire_resistance: 1,
    tags: [
      "flammable"
    ]
  },
  {
    name: "Maritime Pine",
    description: "Resinous tree that spreads fire quickly.",
    type: "vegetation",
    price: 20,
    purchasable: true,
    flammability: 8,
    fire_resistance: 2,
    tags: [
      "native",
      "flammable"
    ]
  },
  {
    name: "Gravel Path",
    description: "Bare strip that slows ground fires.",
    type: "terrain",
    price: 40,
    purchasable: true,
    flammability: 0,
    fire_resistance: 9,
    tags: [
      "barrier"
    ]
  },
  {
    name: "Firebreak",
    description: "Cleared strip that stops fire from spreading.",
    type: "terrain",
    price: 80,
    purchasable: true,
    flammability: 0,
    fire_resistance: 10,
    tags: [
      "barrier"
    ]
  },
  {
    name: "Water Tank",
    description: "Water reserve for emergencies.",
    type: "defense",
    price: 120,
    purchasable: true,
    flammability: 0,
    fire_resistance: 10,
    tags: [
      "emergency"
    ]
  },
  {
    name: "Brush Cutter",
    description: "Clears dry vegetation around the house.",
    type: "defense",
    price: 60,
    purchasable: true,
    flammability: 1,
    fire_resistance: 7,
    tags: [
      "maintenance"
    ]
  }
];

export default {
  async up(queryInterface) {
    const names = [...new Set(ITEMS.flatMap((item) => item.tags))];
    const tags = await queryInterface.bulkInsert(
      "tags",
      names.map((name) => ({ name })),
      { returning: ["id", "name"] }
    );
    const items = await queryInterface.bulkInsert(
      "items",
      ITEMS.map(({ tags: _tags, ...item }) => item),
      { returning: ["id", "name"] }
    );

    const idOf = (rows, name) => rows.find((row) => row.name === name).id;
    await queryInterface.bulkInsert(
      "item_tags",
      ITEMS.flatMap((item) =>
        item.tags.map((tag) => ({ item_id: idOf(items, item.name), tag_id: idOf(tags, tag) }))
      )
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("items", { name: ITEMS.map((item) => item.name) });
    await queryInterface.bulkDelete("tags", { name: ITEMS.flatMap((item) => item.tags) });
  },
};
