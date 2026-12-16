import type { BlockStandard } from "../standards";

export const highlightedLinks: BlockStandard = {
  names: ["HighlightedLinks", "DestaqueLinks"],
  props: {
    backgroundColor: "#ffffff",
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    titleSize: 20,
    titleColor: "#111827",
    cardBorderRadius: 16,
    cardTitleSize: 16,
    cardTitleColor: "#ffffff"
  },
  legacy: {
    backgroundColor: [
      "#ffffff"
    ],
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
    titleSize: [
      20
    ],
    titleColor: [
      "#111827"
    ],
    cardBorderRadius: [
      8
    ],
    cardTitleSize: [
      15
    ],
    cardTitleColor: [
      "#ffffff"
    ]
  },
};
