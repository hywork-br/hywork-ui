import type { BlockStandard } from "../standards";

export const destaqueColaboradores: BlockStandard = {
  names: ["DestaqueColaboradores"],
  props: {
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
    cardBackgroundColor: "#ffffff"
  },
  legacy: {
    border: [
      {
        width: 1,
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
      1
    ],
    showShadow: [
      true
    ],
    cardBackgroundColor: [
      "#ffffff"
    ]
  },
};
