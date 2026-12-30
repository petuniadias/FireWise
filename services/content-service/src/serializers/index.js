import { deletedSchema } from "../../../../shared/serializers/index.js";
import { questionSerializer } from "./questions.serializer.js";
import { eventSerializer } from "./events.serializer.js";

export { questionSerializer, eventSerializer };

export const schemas = {
  Deleted: deletedSchema,
  ...questionSerializer.schemas,
  ...eventSerializer.schemas,
};
