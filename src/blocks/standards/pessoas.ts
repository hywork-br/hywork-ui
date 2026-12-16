import type { BlockStandard } from "../standards";

export const pessoas: BlockStandard = {
  names: ["Pessoas", "People"],
  props: {
    titleFontSize: 20,
    cardBackgroundColor: "#ffffff",
    border: {
      width: 1,
      style: "solid",
      color: "#e5e7eb",
      radius: {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
    },
    showShadow: false,
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    imageSize: 108,
    imageShape: "circle",
    imageAlignment: "center",
    nameFontSize: 16,
    nameFontWeight: 600,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    shadow: "none"
  },
  legacy: {
    titleFontSize: [
      24
    ],
    cardBackgroundColor: [
      "#ffffff"
    ],
    border: [
      {
        width: 1,
        style: "solid",
        color: "#e5e7eb",
        radius: {
          topLeft: 12,
          topRight: 12,
          bottomRight: 12,
          bottomLeft: 12
        }
      }
    ],
    "border.color": [
      "#e5e7eb"
    ],
    "border.radius.bottomLeft": [
      12
    ],
    "border.radius.bottomRight": [
      12
    ],
    "border.radius.topLeft": [
      12
    ],
    "border.radius.topRight": [
      12
    ],
    "border.style": [
      "solid"
    ],
    "border.width": [
      1
    ],
    showShadow: [
      true
    ],
    padding: [
      {
        top: 16,
        right: 16,
        bottom: 16,
        left: 16
      }
    ],
    "padding.bottom": [
      16
    ],
    "padding.left": [
      16
    ],
    "padding.right": [
      16
    ],
    "padding.top": [
      16
    ],
    imageSize: [
      96
    ],
    imageShape: [
      "circle"
    ],
    imageAlignment: [
      "center"
    ],
    nameFontSize: [
      16
    ],
    nameFontWeight: [
      600
    ],
    borderWidth: [
      0
    ],
    borderColor: [
      "#e5e7eb"
    ],
    borderRadius: [
      12
    ],
    shadow: [
      "sm"
    ]
  },
};
