import { THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, MUTED_TEXT, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ titleFontSize: 24, titleFontWeight: 700, titleColor: "#111827", nameColor: "#111827", jobColor: "#6b7280", descriptionColor: "#6b7280", descriptionFontSize: 13, margin: { top: 0, right: 0, bottom: 0, left: 0 } },
  ...{
    titleFontSize: 20,
    cardBackgroundColor: "#ffffff",
    border: {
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
    showShadow: false,
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    imageSize: 108,
    imageShape: "circle",
    imageAlignment: "center",
    nameFontSize: 16,
    nameFontWeight: 600,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    shadow: "none"
  },
};

export const pessoas: BlockStandard = {
  names: ["Pessoas", "People"],
  // HCK-896: título 18 seminegrito, nome 14/500, sem borda e sem sombra, cores do tema.
  props: { titleFontSize: T.title.fontSize, titleFontWeight: T.title.fontWeight, titleColor: THEME_TEXT, nameFontSize: T.itemTitle.fontSize, nameFontWeight: T.itemTitle.fontWeight, nameColor: THEME_TEXT, jobColor: MUTED_TEXT, descriptionColor: MUTED_TEXT, descriptionFontSize: T.body.fontSize, cardBackgroundColor: BG.structure, cardGap: SP.itemGap, imageSize: 108, imageShape: "circle", imageAlignment: "center", borderWidth: 0, borderColor: DV.color, borderRadius: BLOCK_TOKENS.radius.card, shadow: BLOCK_TOKENS.shadow, showShadow: false, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block), },
  legacy: withHistory(before, {
    titleFontSize: [
      24
    ],
    cardBackgroundColor: [
      "#ffffff"
    ],
    border: [
      {
        width: 1,
        style: "solid",
        color: "#e5e7eb",
        radius: {
          topLeft: 12,
          topRight: 12,
          bottomRight: 12,
          bottomLeft: 12
        }
      }
    ],
    "border.color": [
      "#e5e7eb"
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
    showShadow: [
      true
    ],
    padding: [
      {
        top: 16,
        right: 16,
        bottom: 16,
        left: 16
      }
    ],
    "padding.bottom": [
      16
    ],
    "padding.left": [
      16
    ],
    "padding.right": [
      16
    ],
    "padding.top": [
      16
    ],
    imageSize: [
      96
    ],
    imageShape: [
      "circle"
    ],
    imageAlignment: [
      "center"
    ],
    nameFontSize: [
      16
    ],
    nameFontWeight: [
      600
    ],
    borderWidth: [
      0
    ],
    borderColor: [
      "#e5e7eb"
    ],
    borderRadius: [
      12
    ],
    shadow: [
      "sm"
    ]
  }),
};
