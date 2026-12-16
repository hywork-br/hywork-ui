import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const commentsSystem: BlockStandard = {
  names: ["CommentsSystem"],
  props: {
    backgroundColor: "#ffffff",
    borderColor: "transparent",
    padding: 24,
    borderRadius: 8,
    commentBackgroundColor: "#f9fafb",
    accentColor: BRAND_COLOR
  },
  legacy: {
    backgroundColor: [
      "#ffffff"
    ],
    borderColor: [
      "transparent"
    ],
    padding: [
      24
    ],
    borderRadius: [
      16
    ],
    commentBackgroundColor: [
      "#ffffff"
    ],
    accentColor: [
      "#3b82f6"
    ]
  },
};
