import { createSchema } from "graphql-yoga";
import { resolvers } from "./resolvers.js";

const typeDefs = /* GraphQL */ `
  "Item vendido na loja do jogo"
  type Item {
    id: ID!
    name: String!
    description: String!
    "vegetation, terrain ou defense"
    type: String!
    price: Float!
    purchasable: Boolean!
    flammability: Int!
    fire_resistance: Int!
    "flammability - fire_resistance: quanto maior, mais perigoso é o item"
    fire_risk: Int!
    tags: [Tag!]!
  }

  type Tag {
    id: ID!
    name: String!
  }

  input ItemInput {
    name: String!
    description: String!
    type: String!
    price: Float!
    purchasable: Boolean
    flammability: Int
    fire_resistance: Int
  }

  input ItemUpdateInput {
    name: String
    description: String
    type: String
    price: Float
    purchasable: Boolean
    flammability: Int
    fire_resistance: Int
  }

  type Query {
    "Lista os itens, com filtros opcionais por tipo, texto e nome da tag"
    items(type: String, search: String, tag: String): [Item!]!
    "Devolve null se o item não existir"
    item(id: ID!): Item
    tags: [Tag!]!
  }

  "Todas as mutations exigem um JWT com role admin"
  type Mutation {
    createItem(input: ItemInput!): Item!
    updateItem(id: ID!, input: ItemUpdateInput!): Item!
    deleteItem(id: ID!): Boolean!
    "Substitui as tags do item"
    setItemTags(itemId: ID!, tagIds: [ID!]!): Item!
  }
`;

export const schema = createSchema({ typeDefs, resolvers });
