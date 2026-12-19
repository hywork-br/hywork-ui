import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ gap: 16, margin: { top: 0, right: 0, bottom: 0, left: 0 } },
  ...{
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    border: {
      width: 0,
      style: "solid",
      color: "#000000",
      radius: {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
    },
    background: {
      type: "color",
      color: "#ffffff",
      image: {
        url: "",
        size: "cover",
        position: "center",
        repeat: "no-repeat"
      },
      gradient: {
        type: "linear",
        angle: 90,
        colors: [
          {
            color: "#ffffff",
            position: 0
          },
          {
            color: "#f9fafb",
            position: 100
          }
        ]
      },
      overlay: {
        enabled: false,
        color: "#000000",
        opacity: 0.1
      }
    }
  },
};

export const enhancedImageGallery: BlockStandard = {
  names: ["EnhancedImageGallery"],
  // HCK-896: moldura branca, margem 24 embaixo, espaço entre imagens 16.
  props: { gap: SP.itemGap, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block), },
  legacy: withHistory(before, {
    padding: [
      {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      },
      {
        top: 24,
        right: 24,
        bottom: 24,
        left: 24
      }
    ],
    "padding.top": [
      0,
      24
    ],
    "padding.right": [
      0,
      24
    ],
    "padding.bottom": [
      0,
      24
    ],
    "padding.left": [
      0,
      24
    ],
    border: [
      {
        width: 0,
        style: "solid",
        color: "#000000",
        radius: {
          topLeft: 0,
          topRight: 0,
          bottomRight: 0,
          bottomLeft: 0
        }
      },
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
    "border.width": [
      0
    ],
    "border.color": [
      "#000000",
      "#e5e7eb"
    ],
    "border.radius.topLeft": [
      0,
      8
    ],
    "border.radius.topRight": [
      0,
      8
    ],
    "border.radius.bottomRight": [
      0,
      8
    ],
    "border.radius.bottomLeft": [
      0,
      8
    ],
    "background.color": [
      "transparent",
      "#ffffff"
    ],
    background: [
      {
        type: "color",
        color: "transparent",
        image: {
          url: "",
          size: "cover",
          position: "center",
          repeat: "no-repeat"
        },
        gradient: {
          type: "linear",
          angle: 90,
          colors: [
            {
              color: "#ffffff",
              position: 0
            },
            {
              color: "#f9fafb",
              position: 100
            }
          ]
        },
        overlay: {
          enabled: false,
          color: "#000000",
          opacity: 0.1
        }
      },
      {
        type: "color",
        color: "#ffffff",
        image: {
          url: "",
          size: "cover",
          position: "center",
          repeat: "no-repeat"
        },
        gradient: {
          type: "linear",
          angle: 90,
          colors: [
            {
              color: "#ffffff",
              position: 0
            },
            {
              color: "#f9fafb",
              position: 100
            }
          ]
        },
        overlay: {
          enabled: false,
          color: "#000000",
          opacity: 0.1
        }
      }
    ]
  }),
};
