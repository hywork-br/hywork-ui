import type { BlockStandard } from "../standards";

export const collapsibleSidebar: BlockStandard = {
  names: ["CollapsibleSidebar"],
  props: {
    width: 250,
    textColor: "#64748B",
    activeColor: "#F7F9FC"
  },
  legacy: {
    width: [
      240
    ],
    textColor: [
      "#1f272f"
    ],
    activeColor: [
      "#e8f0fe"
    ]
  },
};
