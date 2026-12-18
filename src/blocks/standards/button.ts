import { BRAND_COLOR, BRAND_FOREGROUND } from "../brand";
import type { BlockStandard } from "../standards";

export const button: BlockStandard = {
  names: ["Button"],
  props: {
    backgroundColor: BRAND_COLOR,
    textColor: BRAND_FOREGROUND,
    borderRadius: 12,
    border: {
      width: 1,
      style: "solid",
      color: BRAND_COLOR,
      radius: {
        topLeft: 12,
        topRight: 12,
        bottomRight: 12,
        bottomLeft: 12
      }
    }
  },
  legacy: {
    backgroundColor: [
      "#014973"
    ],
    textColor: [
      "#ffffff"
    ],
    borderRadius: [
      4
    ],
    "border.color": [
      "#014973"
    ],
    "border.radius.topLeft": [
      4
    ],
    "border.radius.topRight": [
      4
    ],
    "border.radius.bottomRight": [
      4
    ],
    "border.radius.bottomLeft": [
      4
    ],
    "border.width": [
      1
    ],
    "border.style": [
      "solid"
    ]
  },
  pairs: [["backgroundColor", "textColor"]],
};
