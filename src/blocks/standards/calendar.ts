import { BRAND_COLOR, THEME_PRIMARY } from "../brand";
import { FRAMED, MARGIN, SOFT_PRIMARY, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ margin: { top: 0, right: 0, bottom: 0, left: 0 } },
  ...{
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
        opacity: 50
      }
    },
    headerSize: 20,
    accentColor: BRAND_COLOR,
    hoverColor: "#f3f4f6",
    borderColor: "#e5e7eb"
  },
};

export const calendar: BlockStandard = {
  names: ["Calendar"],
  // HCK-896: título 18, moldura branca, destaque no tema.
  props: { headerSize: T.title.fontSize, accentColor: THEME_PRIMARY, hoverColor: SOFT_PRIMARY, borderColor: DV.color, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block) },
  legacy: withHistory(before, {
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
      1,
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
          opacity: 50
        }
      }
    ],
    "background.type": [
      "color"
    ],
    "background.color": [
      "#ffffff"
    ],
    "background.image": [
      {
        url: "",
        size: "cover",
        position: "center",
        repeat: "no-repeat"
      }
    ],
    "background.image.url": [
      ""
    ],
    "background.image.size": [
      "cover"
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
            color: "#f9fafb",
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
          color: "#f9fafb",
          position: 100
        }
      ]
    ],
    "background.overlay": [
      {
        enabled: false,
        color: "#000000",
        opacity: 50
      }
    ],
    "background.overlay.enabled": [
      false
    ],
    "background.overlay.color": [
      "#000000"
    ],
    "background.overlay.opacity": [
      50
    ],
    headerSize: [
      14,
      32
    ],
    accentColor: [
      "#3b82f6",
      "#2563eb"
    ],
    hoverColor: [
      "#f3f4f6"
    ],
    borderColor: [
      "#e5e7eb"
    ]
  }),
};
