import { BRAND_COLOR, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ textColor: "#374151", titleColor: "#111827", borderColor: "#e5e7eb", gap: 32, margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 32, right: 32, bottom: 32, left: 32 } },
  ...{
    backgroundColor: "#ffffff",
    cardBackgroundColor: "#ffffff",
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    borderWidth: 0,
    borderRadius: 8,
    cardStyle: "card",
    accentColor: BRAND_COLOR
  },
};

export const newsListPageWithData: BlockStandard = {
  names: ["NewsListPageWithData", "NewsListPage"],
  // HCK-897: sem borda, cards sem fundo, cores do tema, espaço 16.
  props: { backgroundColor: BG.block, cardBackgroundColor: BG.structure, textColor: THEME_TEXT, titleColor: THEME_TEXT, accentColor: THEME_PRIMARY, borderColor: DV.color, borderWidth: 0, borderRadius: BLOCK_TOKENS.radius.card, gap: SP.itemGap, cardStyle: "card", margin: MARGIN, padding: FRAMED },
  legacy: withHistory(before, {
    backgroundColor: [
      "#ffffff"
    ],
    cardBackgroundColor: [
      "#ffffff"
    ],
    padding: [
      {
        top: 32,
        right: 32,
        bottom: 32,
        left: 32
      },
      {
        top: 24,
        right: 24,
        bottom: 24,
        left: 24
      }
    ],
    "padding.bottom": [
      32,
      24
    ],
    "padding.left": [
      32,
      24
    ],
    "padding.right": [
      32,
      24
    ],
    "padding.top": [
      32,
      24
    ],
    borderWidth: [
      1
    ],
    borderRadius: [
      16
    ],
    cardStyle: [
      "card"
    ],
    accentColor: [
      "#3b82f6"
    ]
  }),
};
