import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const newsListPageWithData: BlockStandard = {
  names: ["NewsListPageWithData", "NewsListPage"],
  props: {
    backgroundColor: "#ffffff",
    cardBackgroundColor: "#ffffff",
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    borderWidth: 0,
    borderRadius: 8,
    cardStyle: "card",
    accentColor: BRAND_COLOR
  },
  legacy: {
    backgroundColor: [
      "#ffffff"
    ],
    cardBackgroundColor: [
      "#ffffff"
    ],
    padding: [
      {
        top: 32,
        right: 32,
        bottom: 32,
        left: 32
      },
      {
        top: 24,
        right: 24,
        bottom: 24,
        left: 24
      }
    ],
    "padding.bottom": [
      32,
      24
    ],
    "padding.left": [
      32,
      24
    ],
    "padding.right": [
      32,
      24
    ],
    "padding.top": [
      32,
      24
    ],
    borderWidth: [
      1
    ],
    borderRadius: [
      16
    ],
    cardStyle: [
      "card"
    ],
    accentColor: [
      "#3b82f6"
    ]
  },
};
