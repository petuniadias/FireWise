import { GraphQLError } from "graphql";
import ItemsService from "../services/items.service.js";
import TagsService from "../services/tags.service.js";
import { logger } from "../middlewares/logger.js";
import { ROLES } from "../../../../shared/auth/index.js";
import { httpError, toHttpError } from "../../../../shared/errors/index.js";

const CODES = {
  400: "BAD_USER_INPUT",
  401: "UNAUTHENTICATED",
  403: "FORBIDDEN",
  404: "NOT_FOUND",
  409: "CONFLICT",
};

// Usa a mesma tradução de erros da API REST.
const resolver = (resolve) => async (parent, args, context) => {
  try {
    return await resolve(parent, args, context);
  } catch (error) {
    const { status, message } = toHttpError(error);
    const requestId = context.request?.headers.get("x-request-id");
    logger[status >= 500 ? "error" : "warn"]({ err: error, requestId }, "GraphQL request failed");
    throw new GraphQLError(message, {
      extensions: { code: CODES[status] ?? "INTERNAL_SERVER_ERROR" },
    });
  }
};

const adminOnly = (resolve) =>
  resolver((parent, args, context) => {
    if (!context.user) throw httpError(401, "Authentication required.");
    if (context.user.role !== ROLES.ADMIN) throw httpError(403, "Forbidden.");
    return resolve(parent, args, context);
  });

export const resolvers = {
  Item: {
    fire_risk: (item) => item.flammability - item.fire_resistance,
    tags: (item) => item.tags ?? item.getTags({ joinTableAttributes: [] }),
  },

  Query: {
    items: resolver((_, filters) => ItemsService.getItems(filters, { withTags: true })),
    item: resolver(async (_, { id }) => {
      try {
        return await ItemsService.getItemById(id, { withTags: true });
      } catch (error) {
        if (error.status === 404) return null;
        throw error;
      }
    }),
    tags: resolver(() => TagsService.getTags()),
  },

  Mutation: {
    createItem: adminOnly((_, { input }) => ItemsService.createItem(input)),
    updateItem: adminOnly((_, { id, input }) => ItemsService.updateItem(id, input)),
    deleteItem: adminOnly(async (_, { id }) => {
      await ItemsService.deleteItem(id);
      return true;
    }),
    setItemTags: adminOnly((_, { itemId, tagIds }) => ItemsService.setItemTags(itemId, tagIds)),
  },
};
