import { badgeSerializer } from "./badges.serializer.js";
import { userBadgeSerializer } from "./userBadges.serializer.js";

export { badgeSerializer, userBadgeSerializer };

export const schemas = {
  ...badgeSerializer.schemas,
  ...userBadgeSerializer.schemas,
};
