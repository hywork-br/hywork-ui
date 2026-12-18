import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const birthdayDisplay: BlockStandard = {
  names: ["BirthdayDisplay"],
  props: {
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
    backgroundColor: "#ffffff",
    titleColor: "#111827",
    titleSize: 20,
    titleWeight: "bold",
    textColor: "#374151",
    initialsBackgroundColor: BRAND_COLOR,
    cardBorderRadius: 8,
    cardShadow: false,
    itemBorderRadius: 8,
    itemBorderWidth: 1,
    itemBorderColor: "#e5e7eb"
  },
  legacy: {
    cardBackgroundColor: [
      "#9c27b0",
      "#d345f8"
    ],
    showConfetti: [
      true
    ],
    backgroundColor: [
      "#ffffff"
    ],
    titleColor: [
      "#111827"
    ],
    titleSize: [
      18
    ],
    titleWeight: [
      "medium"
    ],
    textColor: [
      "#374151"
    ],
    initialsBackgroundColor: [
      "#f23030"
    ],
    cardBorderRadius: [
      8
    ],
    cardShadow: [
      true
    ],
    itemBorderRadius: [
      8
    ],
    itemBorderWidth: [
      0
    ],
    itemBorderColor: [
      "#e5e7eb"
    ],
    "padding.top": [
      16
    ],
    "padding.right": [
      16
    ],
    "padding.bottom": [
      16
    ],
    "padding.left": [
      16
    ],
    "border.width": [
      1
    ],
    "border.style": [
      "solid"
    ],
    "border.color": [
      "#e5e7eb"
    ],
    "border.radius.topLeft": [
      8
    ],
    "border.radius.topRight": [
      8
    ],
    "border.radius.bottomRight": [
      8
    ],
    "border.radius.bottomLeft": [
      8
    ]
  },
};
