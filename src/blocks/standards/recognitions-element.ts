import { THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ textColor: "#1F2937", fontSize: 16, cardSpacing: 24, margin: { top: 50, right: 0, bottom: 50, left: 0 }, padding: { top: 0, right: 20, bottom: 0, left: 20 } },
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
    headerColor: "#111827",
    cardBackgroundColor: "#ffffff",
    cardBorderColor: "#f3f4f6",
    cardBorderWidth: 1,
    cardBorderRadius: 6,
    cardShadow: true,
    carouselShowArrows: true,
    carouselShowDots: true
  },
};

export const recognitionsElement: BlockStandard = {
  names: ["RecognitionsElement", "reconhecimentos", "recognitions"],
  // HCK-897: título 18, cards sem borda nem fundo, moldura branca.
  props: { headerSize: T.title.fontSize, headerColor: THEME_TEXT, textColor: THEME_TEXT, fontSize: T.body.fontSize, cardBackgroundColor: BG.structure, cardBorderColor: DV.color, cardBorderWidth: 0, cardBorderRadius: BLOCK_TOKENS.radius.card, cardShadow: false, cardSpacing: SP.itemGap, carouselShowArrows: true, carouselShowDots: true, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block), },
  legacy: withHistory(before, {
    padding: [
      {
        top: 0,
        right: 20,
        bottom: 0,
        left: 20
      }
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
    ],
    headerColor: [
      "#111827"
    ],
    cardBackgroundColor: [
      "#ffffff"
    ],
    cardBorderColor: [
      "#D8E0EA"
    ],
    cardBorderWidth: [
      1
    ],
    cardBorderRadius: [
      24
    ],
    cardShadow: [
      true
    ],
    carouselShowArrows: [
      true
    ],
    carouselShowDots: [
      true
    ]
  }),
};
