import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const newsArticleLayout: BlockStandard = {
  names: ["NewsArticleLayout"],
  props: {
    backgroundColor: "#ffffff",
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    border: {
      width: 0,
      style: "solid",
      color: "#e5e7eb",
      radius: {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
    },
    titleColor: "#111827",
    textColor: "#374151",
    accentColor: BRAND_COLOR
  },
  legacy: {
    backgroundColor: [
      "#ffffff"
    ],
    padding: [
      {
        top: 24,
        right: 24,
        bottom: 24,
        left: 24
      }
    ],
    "padding.bottom": [
      24
    ],
    "padding.left": [
      24
    ],
    "padding.right": [
      24
    ],
    "padding.top": [
      24
    ],
    border: [
      {
        width: 0,
        style: "solid",
        color: "#e5e7eb",
        radius: {
          topLeft: 0,
          topRight: 0,
          bottomRight: 0,
          bottomLeft: 0
        }
      }
    ],
    "border.color": [
      "#e5e7eb"
    ],
    "border.radius.bottomLeft": [
      0
    ],
    "border.radius.bottomRight": [
      0
    ],
    "border.radius.topLeft": [
      0
    ],
    "border.radius.topRight": [
      0
    ],
    "border.style": [
      "solid"
    ],
    "border.width": [
      0
    ],
    titleColor: [
      "#111827"
    ],
    textColor: [
      "#374151"
    ],
    accentColor: [
      "#3b82f6"
    ]
  },
};
