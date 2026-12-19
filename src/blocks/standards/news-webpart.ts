import { BRAND_COLOR, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O padrão da HCK-137, que sai: seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
    backgroundColor: "#ffffff",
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
            color: "#f3f4f6",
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
    borderRadius: 8,
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    titleColor: "#111827",
    textColor: "#374151",
    accentColor: BRAND_COLOR,
    cardShadow: "sm",
    imageHeight: 200,
    titleSize: 16,
    excerptSize: 14,
    borderColor: "#e5e7eb",
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    dateSize: 12,
    spacing: 16,
  };

export const newsWebpart: BlockStandard = {
  names: ["NewsWebpart"],
  // HCK-895: nenhuma sombra, sem borda de linha; texto e destaque pelo tema.
  props: {
    backgroundColor: BLOCK_TOKENS.background.block,
    background: solidBackground(BLOCK_TOKENS.background.block),
    border: elementBorder(),
    borderRadius: BLOCK_TOKENS.radius.card,
    borderColor: BLOCK_TOKENS.divider.color,
    margin: MARGIN,
    padding: FRAMED,
    titleColor: THEME_TEXT,
    textColor: THEME_TEXT,
    accentColor: THEME_PRIMARY,
    cardShadow: BLOCK_TOKENS.shadow,
    imageHeight: 200,
    // O título do elemento sai de `titleSize` + 4 (14 + 4 = 18).
    titleSize: BLOCK_TOKENS.typography.itemTitle.fontSize,
    excerptSize: BLOCK_TOKENS.typography.body.fontSize,
    dateSize: BLOCK_TOKENS.typography.caption.fontSize,
    spacing: BLOCK_TOKENS.spacing.itemGap,
  },
  legacy: withHistory(before, {
    backgroundColor: [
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
              color: "#f3f4f6",
              position: 100
            }
          ]
        },
        overlay: {
          enabled: false,
          color: "#000000",
          opacity: 50
        }
      }
    ],
    "background.color": [
      "#ffffff"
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
          color: "#f3f4f6",
          position: 100
        }
      ]
    ],
    "background.gradient.type": [
      "linear"
    ],
    "background.image.position": [
      "center"
    ],
    "background.image.repeat": [
      "no-repeat"
    ],
    "background.image.size": [
      "cover"
    ],
    "background.image.url": [
      ""
    ],
    "background.overlay.color": [
      "#000000"
    ],
    "background.overlay.enabled": [
      false
    ],
    "background.overlay.opacity": [
      50
    ],
    "background.type": [
      "color"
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
      0
    ],
    borderRadius: [
      8
    ],
    padding: [
      {
        top: 24,
        right: 24,
        bottom: 24,
        left: 24
      }
    ],
    "padding.bottom": [
      24
    ],
    "padding.left": [
      24
    ],
    "padding.right": [
      24
    ],
    "padding.top": [
      24
    ],
    titleColor: [
      "#111827"
    ],
    textColor: [
      "#374151"
    ],
    accentColor: [
      "#3b82f6"
    ],
    cardShadow: [
      "sm"
    ],
    imageHeight: [
      200
    ],
    titleSize: [
      16
    ],
    excerptSize: [
      14
    ]
  }),
};
