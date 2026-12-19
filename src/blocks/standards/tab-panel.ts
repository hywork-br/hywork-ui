import { BRAND_FOREGROUND, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ headerColor: "#1f2937", textColor: "#374151", fontSize: 14, tabBackground: "#ffffff", tabTextColor: "#374151", activeTabBackground: "#f3f4f6", activeTabTextColor: "#1f2937", contentBackground: "#ffffff", contentTextColor: "#374151", margin: { top: 0, right: 0, bottom: 0, left: 0 } },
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
        angle: 0,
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
    variant: "pill",
    tabBackground: "transparent",
    tabTextColor: "#4b5563"
  },
};

export const tabPanel: BlockStandard = {
  names: ["TabPanel"],
  // HCK-896: título 18, aba ativa na cor principal, conteúdo sem fundo.
  props: { headerSize: T.title.fontSize, headerColor: THEME_TEXT, textColor: THEME_TEXT, fontSize: T.body.fontSize, variant: "pill", tabBackground: BG.structure, tabTextColor: THEME_TEXT, activeTabBackground: THEME_PRIMARY, activeTabTextColor: BRAND_FOREGROUND, contentBackground: BG.structure, contentTextColor: THEME_TEXT, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block), },
  legacy: withHistory(before, {
    padding: [
      {
        top: 16,
        right: 16,
        bottom: 16,
        left: 16
      }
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
      },
      {
        width: 1,
        style: "solid",
        color: "#e2e8f0",
        radius: {
          topLeft: 8,
          topRight: 8,
          bottomRight: 8,
          bottomLeft: 8
        }
      }
    ],
    "border.width": [
      0,
      1
    ],
    "border.color": [
      "#e5e7eb",
      "#e2e8f0"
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
          angle: 0,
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
          angle: 0,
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
          opacity: 50
        }
      },
      {
        type: "color",
        color: "#ffffff",
        image: {
          url: "",
          size: "cover",
          position: "center",
          repeat: "no-repeat",
          customSize: "",
          customPosition: ""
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
              color: "#f3f4f6",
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
    ],
    variant: [
      "default"
    ],
    tabBackground: [
      "#ffffff"
    ],
    tabTextColor: [
      "#374151"
    ]
  }),
  pairs: [["tabBackground", "tabTextColor"]],
};
