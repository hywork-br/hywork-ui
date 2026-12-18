import { BRAND_COLOR, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ headerColor: "#1f2937", textColor: "#374151", fontSize: 14, margin: { top: 50, right: 0, bottom: 50, left: 0 }, padding: { top: 0, right: 20, bottom: 0, left: 20 } },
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
      color: "#e5e7eb",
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
        opacity: 0.5
      }
    },
    headerSize: 20,
    accentColor: BRAND_COLOR
  },
};

export const feed: BlockStandard = {
  names: ["Feed"],
  // HCK-896: título 18, texto 14, moldura branca, destaque no tema.
  props: { headerSize: T.title.fontSize, headerColor: THEME_TEXT, textColor: THEME_TEXT, fontSize: T.body.fontSize, accentColor: THEME_PRIMARY, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block), },
  legacy: withHistory(before, {
    accentColor: [
      "#3b82f6"
    ],
    padding: [
      {
        top: 0,
        right: 20,
        bottom: 0,
        left: 20
      }
    ],
    "padding.top": [
      0
    ],
    "padding.right": [
      20
    ],
    "padding.bottom": [
      0
    ],
    "padding.left": [
      20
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
    "border.width": [
      0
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
    ],
    "background.color": [
      "#ffffff"
    ],
    background: [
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
          opacity: 0.5
        }
      }
    ],
    headerSize: [
      32
    ]
  }),
};
