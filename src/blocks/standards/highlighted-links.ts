import { THEME_TEXT } from "../brand";
import { FRAMED, MARGIN } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O padrão da HCK-137, que sai: seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
    backgroundColor: "#ffffff",
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    titleSize: 20,
    titleColor: "#111827",
    cardBorderRadius: 16,
    cardTitleSize: 16,
    cardTitleColor: "#ffffff",
    gap: 12,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  };

export const highlightedLinks: BlockStandard = {
  names: ["HighlightedLinks", "DestaqueLinks"],
  // HCK-895: tamanhos, espaço e canto pela base; título do card em branco sobre a imagem.
  props: {
    backgroundColor: BLOCK_TOKENS.background.block,
    margin: MARGIN,
    padding: FRAMED,
    gap: BLOCK_TOKENS.spacing.itemGap,
    titleSize: BLOCK_TOKENS.typography.title.fontSize,
    titleColor: THEME_TEXT,
    cardTitleSize: BLOCK_TOKENS.typography.itemTitle.fontSize,
    cardTitleColor: BLOCK_TOKENS.background.card,
    cardBorderRadius: BLOCK_TOKENS.radius.card,
  },
  legacy: withHistory(before, {
    backgroundColor: [
      "#ffffff"
    ],
    padding: [
      {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }
    ],
    "padding.bottom": [
      0
    ],
    "padding.left": [
      0
    ],
    "padding.right": [
      0
    ],
    "padding.top": [
      0
    ],
    titleSize: [
      20
    ],
    titleColor: [
      "#111827"
    ],
    cardBorderRadius: [
      8
    ],
    cardTitleSize: [
      15
    ],
    cardTitleColor: [
      "#ffffff"
    ]
  }),
};
