import { THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O padrão da HCK-137, que sai: seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
    background: {
      type: "color",
      color: "#FFFFFF",
      image: {
        url: "",
        size: "cover",
        position: "center",
        repeat: "no-repeat"
      },
      gradient: {
        type: "linear",
        angle: 135,
        colors: [
          {
            color: "#FFFFFF",
            position: 0
          },
          {
            color: "#EEF2F7",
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
      color: "#E5E7EB",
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
    linkFontSize: 14,
    descriptionFontSize: 12,
    titleColor: "",
    textColor: "",
    accentColor: "",
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    itemBackground: "",
    itemBorderColor: "",
    itemBorderWidth: 1,
    itemRadius: 12,
    itemGap: 16,
  };

export const quickLinks: BlockStandard = {
  names: ["QuickLinks", "LinksRapidos"],
  // HCK-895: tamanhos pela base; texto e destaque pelo tema (antes, vazio = cor principal do workspace).
  props: {
    titleFontSize: BLOCK_TOKENS.typography.title.fontSize,
    linkFontSize: BLOCK_TOKENS.typography.itemTitle.fontSize,
    descriptionFontSize: BLOCK_TOKENS.typography.caption.fontSize,
    titleColor: THEME_TEXT,
    textColor: THEME_TEXT,
    accentColor: THEME_PRIMARY,
    margin: MARGIN,
    padding: FRAMED,
    border: elementBorder(),
    background: solidBackground(BLOCK_TOKENS.background.block),
    itemBackground: BLOCK_TOKENS.background.structure,
    itemBorderColor: BLOCK_TOKENS.divider.color,
    itemBorderWidth: BLOCK_TOKENS.border.width,
    itemRadius: BLOCK_TOKENS.radius.card,
    itemGap: BLOCK_TOKENS.spacing.itemGap,
  },
  legacy: withHistory(before, {
    background: [
      {
        type: "color",
        color: "#FFFFFF",
        image: {
          url: "",
          size: "cover",
          position: "center",
          repeat: "no-repeat"
        },
        gradient: {
          type: "linear",
          angle: 135,
          colors: [
            {
              color: "#FFFFFF",
              position: 0
            },
            {
              color: "#EEF2F7",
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
    "background.color": [
      "#FFFFFF"
    ],
    "background.gradient.angle": [
      135
    ],
    "background.gradient.colors": [
      [
        {
          color: "#FFFFFF",
          position: 0
        },
        {
          color: "#EEF2F7",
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
      0.5
    ],
    "background.type": [
      "color"
    ],
    border: [
      {
        width: 1,
        style: "solid",
        color: "#E5E7EB",
        radius: {
          topLeft: 12,
          topRight: 12,
          bottomRight: 12,
          bottomLeft: 12
        }
      }
    ],
    "border.color": [
      "#E5E7EB"
    ],
    "border.radius.bottomLeft": [
      12
    ],
    "border.radius.bottomRight": [
      12
    ],
    "border.radius.topLeft": [
      12
    ],
    "border.radius.topRight": [
      12
    ],
    "border.style": [
      "solid"
    ],
    "border.width": [
      1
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
    titleFontSize: [
      18
    ]
  }),
};
