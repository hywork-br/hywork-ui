import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const productTabs: BlockStandard = {
  names: ["ProductTabs"],
  props: {
    activeTabColor: BRAND_COLOR,
    activeTabTextColor: "#ffffff",
    inactiveTabColor: "#f3f4f6",
    inactiveTabTextColor: "#4b5563",
    borderColor: "#e5e7eb"
  },
  legacy: {
    activeTabColor: [
      "#1e40af"
    ],
    activeTabTextColor: [
      "#ffffff"
    ],
    inactiveTabColor: [
      "#f3f4f6"
    ],
    inactiveTabTextColor: [
      "#6b7280"
    ],
    borderColor: [
      "#e5e7eb"
    ]
  },
  pairs: [["activeTabColor", "activeTabTextColor"], ["inactiveTabColor", "inactiveTabTextColor"]],
};
