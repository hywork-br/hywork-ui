import { BRAND_COLOR, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, MUTED_TEXT, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ headerColor: "#1f2937", textColor: "#374151", subtitleColor: "#6b7280", fontSize: 16, headerSize: 24, progressBarBackgroundColor: "#e5e7eb", expiredMessageColor: "#ef4444", expiredMessageSize: 24, margin: { top: 20, right: 0, bottom: 20, left: 0 }, padding: { top: 20, right: 20, bottom: 20, left: 20 } },
  ...{
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    background: {
      type: "color",
      color: "#ffffff",
      image: {
        url: "",
        size: "auto",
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
            color: "#000000",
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
    accentColor: BRAND_COLOR,
    progressBarColor: BRAND_COLOR,
    progressBarHeight: 8
  },
};

export const countdown: BlockStandard = {
  names: ["Countdown"],
  // HCK-896: título 18, texto 14, moldura branca, destaque no tema.
  props: { headerSize: T.title.fontSize, headerColor: THEME_TEXT, textColor: THEME_TEXT, subtitleColor: MUTED_TEXT, fontSize: T.body.fontSize, accentColor: THEME_PRIMARY, progressBarColor: THEME_PRIMARY, progressBarBackgroundColor: DV.color, progressBarHeight: 8, expiredMessageColor: THEME_TEXT, expiredMessageSize: T.title.fontSize, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block), },
  legacy: withHistory(before, {
    padding: [
      {
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }
    ],
    "padding.top": [
      20
    ],
    "padding.right": [
      20
    ],
    "padding.bottom": [
      20
    ],
    "padding.left": [
      20
    ],
    background: [
      {
        type: "color",
        color: "transparent",
        image: {
          url: "",
          size: "auto",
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
              color: "#000000",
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
    "background.type": [
      "color"
    ],
    "background.color": [
      "transparent"
    ],
    "background.image": [
      {
        url: "",
        size: "auto",
        position: "center",
        repeat: "no-repeat"
      }
    ],
    "background.image.url": [
      ""
    ],
    "background.image.size": [
      "auto"
    ],
    "background.image.position": [
      "center"
    ],
    "background.image.repeat": [
      "no-repeat"
    ],
    "background.gradient": [
      {
        type: "linear",
        angle: 0,
        colors: [
          {
            color: "#ffffff",
            position: 0
          },
          {
            color: "#000000",
            position: 100
          }
        ]
      }
    ],
    "background.gradient.type": [
      "linear"
    ],
    "background.gradient.angle": [
      0
    ],
    "background.gradient.colors": [
      [
        {
          color: "#ffffff",
          position: 0
        },
        {
          color: "#000000",
          position: 100
        }
      ]
    ],
    "background.overlay": [
      {
        enabled: false,
        color: "#000000",
        opacity: 0.5
      }
    ],
    "background.overlay.enabled": [
      false
    ],
    "background.overlay.color": [
      "#000000"
    ],
    "background.overlay.opacity": [
      0.5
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
    "border.style": [
      "solid"
    ],
    "border.color": [
      "#e5e7eb"
    ],
    "border.radius": [
      {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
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
    accentColor: [
      "#3b82f6"
    ],
    progressBarColor: [
      "#3b82f6"
    ],
    progressBarHeight: [
      8
    ]
  }),
};
