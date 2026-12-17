import { createSchema } from 'graphql-yoga';

import * as catalogService from '../services/items.service.js';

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
        return await catalogService.getAllItems();
      },
      item: async (_, { id }) => {
        return await catalogService.getItemById(id);
      },
    },
  },
});