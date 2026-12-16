import type { BlockStandard } from "../standards";

export const forumComponent: BlockStandard = {
  names: ["ForumComponent", "forumcomponent", "forum"],
  props: {
    borderRadius: "8px"
  },
  legacy: {
    borderRadius: [
      "16px"
    ]
  },
};
