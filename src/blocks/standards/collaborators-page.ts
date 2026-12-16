import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const collaboratorsPage: BlockStandard = {
  names: ["CollaboratorsPage"],
  props: {
    backgroundColor: "#ffffff",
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
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    cardBackgroundColor: "#ffffff",
    cardBorder: {
      width: 1,
      style: "solid",
      color: "#e5e7eb",
      radius: 8
    },
    cardShadow: false,
    titleFontSize: 20,
    cardTitleFontSize: 16,
    accentColor: BRAND_COLOR
  },
  legacy: {
    backgroundColor: [
      "#ffffff"
    ],
    border: [
      {
        width: 0,
        style: "solid",
        color: "#e5e7eb",
        radius: {
          topLeft: 8,
          topRight: 8,
          bottomRight: 8,
          bottomLeft: 8
        }
      }
    ],
    "border.color": [
      "#e5e7eb"
    ],
    "border.radius.bottomLeft": [
      8
    ],
    "border.radius.bottomRight": [
      8
    ],
    "border.radius.topLeft": [
      8
    ],
    "border.radius.topRight": [
      8
    ],
    "border.style": [
      "solid"
    ],
    "border.width": [
      0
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
    cardBackgroundColor: [
      "#ffffff"
    ],
    cardBorder: [
      {
        width: 1,
        style: "solid",
        color: "#e5e7eb",
        radius: 8
      }
    ],
    "cardBorder.color": [
      "#e5e7eb"
    ],
    "cardBorder.radius": [
      8
    ],
    "cardBorder.style": [
      "solid"
    ],
    "cardBorder.width": [
      1
    ],
    cardShadow: [
      true
    ],
    titleFontSize: [
      24
    ],
    cardTitleFontSize: [
      16
    ],
    accentColor: [
      "#3b82f6"
    ]
  },
};
