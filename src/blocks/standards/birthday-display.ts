import { BRAND_FOREGROUND, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS, weightName } from "../tokens";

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
    backgroundColor: "#ffffff",
    titleColor: "#111827",
    titleSize: 20,
    titleWeight: "bold",
    textColor: "#374151",
    initialsBackgroundColor: THEME_PRIMARY,
    cardBorderRadius: 8,
    cardShadow: false,
    itemBorderRadius: 8,
    itemBorderWidth: 1,
    itemBorderColor: "#e5e7eb"
  };

export const birthdayDisplay: BlockStandard = {
  names: ["BirthdayDisplay"],
  // HCK-888: tipografia, espaço e borda pelos BLOCK_TOKENS; cor pelo tema.
  props: {
    padding: { top: BLOCK_TOKENS.spacing.framedPadding, right: BLOCK_TOKENS.spacing.framedPadding, bottom: BLOCK_TOKENS.spacing.framedPadding, left: BLOCK_TOKENS.spacing.framedPadding },
    margin: { top: BLOCK_TOKENS.spacing.margin.top, right: BLOCK_TOKENS.spacing.margin.side, bottom: BLOCK_TOKENS.spacing.margin.bottom, left: BLOCK_TOKENS.spacing.margin.side },
    border: { width: BLOCK_TOKENS.border.width, style: "solid", color: BLOCK_TOKENS.divider.color, radius: { topLeft: BLOCK_TOKENS.radius.card, topRight: BLOCK_TOKENS.radius.card, bottomRight: BLOCK_TOKENS.radius.card, bottomLeft: BLOCK_TOKENS.radius.card } },
    backgroundColor: BLOCK_TOKENS.background.block,
    titleColor: THEME_TEXT,
    titleSize: BLOCK_TOKENS.typography.title.fontSize,
    titleWeight: weightName(BLOCK_TOKENS.typography.title.fontWeight),
    textColor: THEME_TEXT,
    accentColor: THEME_PRIMARY,
    initialsBackgroundColor: THEME_PRIMARY,
    initialsTextColor: BRAND_FOREGROUND,
    nameSize: BLOCK_TOKENS.typography.itemTitle.fontSize,
    nameWeight: weightName(BLOCK_TOKENS.typography.itemTitle.fontWeight),
    dateSize: BLOCK_TOKENS.typography.caption.fontSize,
    dateWeight: weightName(BLOCK_TOKENS.typography.caption.fontWeight),
    departmentSize: BLOCK_TOKENS.typography.caption.fontSize,
    departmentWeight: weightName(BLOCK_TOKENS.typography.caption.fontWeight),
    itemSpacing: BLOCK_TOKENS.spacing.itemGap,
    // Itens sem fundo nem borda sobre a moldura branca: a opção A de "Listagem em linhas" da 137.
    itemBackgroundColor: BLOCK_TOKENS.background.structure,
    cardBorderRadius: BLOCK_TOKENS.radius.card,
    cardShadow: false,
    itemBorderRadius: BLOCK_TOKENS.radius.card,
    itemBorderWidth: BLOCK_TOKENS.border.width,
    itemBorderColor: BLOCK_TOKENS.divider.color
  },
  legacy: withHistory(before, {
    ...{
    cardBackgroundColor: [
      "#9c27b0",
      "#d345f8"
    ],
    showConfetti: [
      true
    ],
    backgroundColor: [
      "#ffffff"
    ],
    titleColor: [
      "#111827"
    ],
    titleSize: [
      18
    ],
    titleWeight: [
      "medium"
    ],
    textColor: [
      "#374151"
    ],
    initialsBackgroundColor: [
      "#f23030"
    ],
    cardBorderRadius: [
      8
    ],
    cardShadow: [
      true
    ],
    itemBorderRadius: [
      8
    ],
    itemBorderWidth: [
      0
    ],
    itemBorderColor: [
      "#e5e7eb"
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
    "border.width": [
      1
    ],
    "border.style": [
      "solid"
    ],
    "border.color": [
      "#e5e7eb"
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
    ]
  },
    ...{"accentColor": ["#f23030"], "margin": [{"top": 0, "right": 0, "bottom": 0, "left": 0}], "initialsTextColor": ["#ffffff"], "nameSize": [16], "nameWeight": ["medium"], "dateSize": [14], "dateWeight": ["normal"], "departmentSize": [14], "departmentWeight": ["normal"], "itemSpacing": [12], "itemBackgroundColor": ["transparent"]},
  }),
};
