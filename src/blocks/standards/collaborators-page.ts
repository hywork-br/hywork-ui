import { BRAND_COLOR, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS, weightName } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ textColor: "#1f2937", cardTextColor: "#374151", headerColor: "#1f2937", gap: 24, titleFontWeight: "bold", cardTextFontSize: 14, margin: { top: 0, right: 0, bottom: 0, left: 0 } },
  ...{
    backgroundColor: "#ffffff",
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
    cardBackgroundColor: "#ffffff",
    cardBorder: {
      width: 1,
      style: "solid",
      color: "#e5e7eb",
      radius: 8
    },
    cardShadow: false,
    titleFontSize: 20,
    cardTitleFontSize: 16,
    accentColor: BRAND_COLOR
  },
};

export const collaboratorsPage: BlockStandard = {
  names: ["CollaboratorsPage"],
  // HCK-897: título 18 seminegrito, card 14, sem borda e sem sombra, cores do tema.
  props: { backgroundColor: BG.block, textColor: THEME_TEXT, headerColor: THEME_TEXT, cardBackgroundColor: BG.structure, cardTextColor: THEME_TEXT, accentColor: THEME_PRIMARY, border: elementBorder(), cardBorder: { width: BLOCK_TOKENS.border.width, style: "solid", color: DV.color, radius: BLOCK_TOKENS.radius.card }, cardShadow: false, titleFontSize: T.title.fontSize, titleFontWeight: weightName(T.title.fontWeight), cardTitleFontSize: T.itemTitle.fontSize, cardTextFontSize: T.body.fontSize, gap: SP.itemGap, margin: MARGIN, padding: FRAMED },
  legacy: withHistory(before, {
    backgroundColor: [
      "#ffffff"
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
    cardBackgroundColor: [
      "#ffffff"
    ],
    cardBorder: [
      {
        width: 1,
        style: "solid",
        color: "#e5e7eb",
        radius: 8
      }
    ],
    "cardBorder.color": [
      "#e5e7eb"
    ],
    "cardBorder.radius": [
      8
    ],
    "cardBorder.style": [
      "solid"
    ],
    "cardBorder.width": [
      1
    ],
    cardShadow: [
      true
    ],
    titleFontSize: [
      24
    ],
    cardTitleFontSize: [
      16
    ],
    accentColor: [
      "#3b82f6"
    ]
  }),
};
