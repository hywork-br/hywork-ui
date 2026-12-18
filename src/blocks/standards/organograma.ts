import type { BlockStandard } from "../standards";

export const organograma: BlockStandard = {
  names: ["Organograma"],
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
    titleFontSize: 20,
    descriptionFontSize: 14
  },
  legacy: {
    backgroundColor: [
      null
    ],
    border: [
      null
    ],
    "border.color": [],
    "border.radius.bottomLeft": [],
    "border.radius.bottomRight": [],
    "border.radius.topLeft": [],
    "border.radius.topRight": [],
    "border.style": [],
    "border.width": [],
    padding: [
      {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }
    ],
    "padding.bottom": [
      0
    ],
    "padding.left": [
      0
    ],
    "padding.right": [
      0
    ],
    "padding.top": [
      0
    ],
    titleFontSize: [
      null
    ],
    descriptionFontSize: [
      null
    ]
  },
};
