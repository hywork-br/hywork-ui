import { THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O padrão da HCK-137, que sai: seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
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
        opacity: 0
      }
    },
    items: {
      radius: 16,
      borderWidth: 0,
      shadow: "soft"
    },
    titleSize: "md",
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  };

export const sourceBlock: BlockStandard = {
  names: ["SourceBlock"],
  // HCK-895: tamanhos pela base, itens sem sombra e sem borda de linha.
  props: {
    titleFontSize: BLOCK_TOKENS.typography.title.fontSize,
    subtitleFontSize: BLOCK_TOKENS.typography.subtitle.fontSize,
    descriptionFontSize: BLOCK_TOKENS.typography.body.fontSize,
    titleColor: THEME_TEXT,
    textColor: THEME_TEXT,
    margin: MARGIN,
    padding: FRAMED,
    border: elementBorder(),
    background: solidBackground(BLOCK_TOKENS.background.block),
    items: { radius: BLOCK_TOKENS.radius.card, borderWidth: 0, shadow: BLOCK_TOKENS.shadow },
    titleSize: "md",
  },
  legacy: withHistory(before, {
    padding: [],
    border: [],
    background: [
      "none"
    ],
    items: [
      {}
    ],
    titleSize: [
      "md"
    ]
  }),
};
