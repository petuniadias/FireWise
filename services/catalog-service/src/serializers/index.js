import { deletedSchema } from "../../../../shared/serializers/index.js";
import { itemSerializer } from "./items.serializer.js";
import { tagSerializer } from "./tags.serializer.js";

export { itemSerializer, tagSerializer };

export const schemas = {
  Deleted: deletedSchema,
  ...itemSerializer.schemas,
  ...tagSerializer.schemas,
};
