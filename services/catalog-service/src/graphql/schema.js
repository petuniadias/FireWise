import { createSchema } from 'graphql-yoga';

import ItemsService from '../services/items.service.js';

export const schema = createSchema({
  typeDefs: `
    type Item {
      id: ID!
      name: String!
      description: String
      type: String
      price: Float
    }

    type Query {
      items: [Item!]!
      item(id: ID!): Item
    }
  `,
  resolvers: {
    Query: {
      items: async () => {
        return await ItemsService.getItems();
      },
      item: async (_, { id }) => {
        return await ItemsService.getItemById(id);
      },
    },
  },
});