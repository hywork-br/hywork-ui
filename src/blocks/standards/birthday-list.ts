import type { BlockStandard } from "../standards";

export const birthdayList: BlockStandard = {
  names: ["BirthdayList"],
  props: {
    headerSize: 20,
    headerColor: "#111827",
    fontSize: 14,
    textColor: "#374151",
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
    }
  },
  legacy: {
    headerSize: [
      32
    ],
    headerColor: [
      "#1f2937"
    ],
    fontSize: [
      14
    ],
    textColor: [
      "#374151"
    ],
    "padding.top": [
      0,
      16
    ],
    "padding.right": [
      20,
      16
    ],
    "padding.bottom": [
      0,
      16
    ],
    "padding.left": [
      20,
      16
    ],
    "border.width": [
      0,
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
