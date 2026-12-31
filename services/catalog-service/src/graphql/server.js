import { createYoga } from "graphql-yoga";
import { schema } from "./schema.js";
import { logger } from "../middlewares/logger.js";
import { verifyToken } from "../../../../shared/auth/index.js";

function getUser(request) {
  const token = request.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return null;

  try {
    const { sub, role } = verifyToken(token);
    return { id: sub, role };
  } catch {
    return null;
  }
}

export const yoga = createYoga({
  schema,
  logging: logger,
  graphqlEndpoint: "/api/graphql",
  // O browser acede através do gateway, que acrescenta o prefixo /catalog.
  graphiql: {
    title: "FireWise GraphQL",
    endpoint: process.env.GRAPHQL_PUBLIC_PATH || "/api/catalog/graphql",
  },
  context: ({ request }) => ({ user: getUser(request) }),
});
