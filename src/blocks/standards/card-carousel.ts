import { BRAND_COLOR, BRAND_FOREGROUND, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, MUTED_TEXT, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ titleColor: "#1f2937", subtitleColor: "#6b7280", arrowColor: "#374151", arrowBgColor: "#ffffff", dotColor: "#d1d5db", defaultCardColor: "#ffffff", defaultTextColor: "#1f2937", defaultButtonTextColor: "#ffffff", gap: 16, margin: { top: 0, right: 0, bottom: 0, left: 0 }, titleSize: 28, subtitleSize: 16, cardShadow: "md" },
  ...{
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
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    titleSize: 20,
    subtitleSize: 14,
    cardRadius: 16,
    cardShadow: "sm",
    dotActiveColor: BRAND_COLOR,
    defaultButtonColor: BRAND_COLOR
  },
};

export const cardCarousel: BlockStandard = {
  names: ["CardCarousel"],
  // HCK-896: título 18, texto 14, canto 8, sem sombra, cores do tema.
  props: { titleSize: T.title.fontSize, subtitleSize: T.subtitle.fontSize, titleColor: THEME_TEXT, subtitleColor: MUTED_TEXT, arrowColor: THEME_TEXT, arrowBgColor: BG.card, dotColor: DV.color, dotActiveColor: THEME_PRIMARY, defaultCardColor: BG.card, defaultTextColor: THEME_TEXT, defaultButtonColor: THEME_PRIMARY, defaultButtonTextColor: BRAND_FOREGROUND, cardRadius: BLOCK_TOKENS.radius.card, cardShadow: BLOCK_TOKENS.shadow, gap: SP.itemGap, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block), },
  legacy: withHistory(before, {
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
    "background.color": [
      "#ffffff"
    ],
    "background.gradient.angle": [
      90
    ],
    "background.gradient.colors": [
      [
        {
          color: "#ffffff",
          position: 0
        },
        {
          color: "#f9fafb",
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
    titleSize: [
      28
    ],
    subtitleSize: [
      16
    ],
    cardRadius: [
      8
    ],
    cardShadow: [
      "md"
    ],
    dotActiveColor: [
      "#3b82f6"
    ],
    defaultButtonColor: [
      "#3b82f6"
    ]
  }),
};
