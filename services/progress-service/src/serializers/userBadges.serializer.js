import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

const fields = {
  user_id: { type: "string", format: "uuid", example: "3fa85f64-5717-4562-b3fc-2c963f66afa6" },
  badge_id: { type: "integer", example: 1 },
};

export const userBadgeSerializer = defineResource("UserBadge", {
  response: {
    id: { type: "integer", example: 1 },
    ...fields,
    ...timestamps,
  },
  create: fields,
  required: ["user_id", "badge_id"],
});
