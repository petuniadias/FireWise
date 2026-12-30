import { authSerializer } from "./auth.serializer.js";
import { userSerializer } from "./users.serializer.js";

export { authSerializer, userSerializer };

export const schemas = {
  ...authSerializer.schemas,
  ...userSerializer.schemas,
};
