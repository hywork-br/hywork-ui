import { BRAND_FOREGROUND, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O padrão da HCK-137, que sai: seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
    headerSize: 20,
    headerColor: "#111827",
    textColor: "#374151",
    backgroundColor: "#ffffff",
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    showArrows: true,
    showDots: true,
    cardWidth: 240,
    avatarSize: 108,
    cardSurfaceColor: "#ffffff",
    cardBorder: {
      width: 1,
      style: "solid",
      color: "#edf1f5",
      radius: {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
    },
    nameSize: 16,
    fontSize: 16,
    buttonColor: "#ffffff",
    buttonTextColor: "#1a1a1a"
  };

export const birthdayCarousel: BlockStandard = {
  names: ["BirthdayCarousel"],
  // HCK-888: tipografia, espaço e borda pelos BLOCK_TOKENS; cor pelo tema.
  props: {
    headerSize: BLOCK_TOKENS.typography.title.fontSize,
    headerColor: THEME_TEXT,
    textColor: THEME_TEXT,
    backgroundColor: BLOCK_TOKENS.background.structure,
    padding: { top: BLOCK_TOKENS.spacing.structurePadding, right: BLOCK_TOKENS.spacing.structurePadding, bottom: BLOCK_TOKENS.spacing.structurePadding, left: BLOCK_TOKENS.spacing.structurePadding },
    margin: { top: BLOCK_TOKENS.spacing.margin.top, right: BLOCK_TOKENS.spacing.margin.side, bottom: BLOCK_TOKENS.spacing.margin.bottom, left: BLOCK_TOKENS.spacing.margin.side },
    showArrows: true,
    showDots: true,
    cardWidth: 240,
    cardSpacing: BLOCK_TOKENS.spacing.itemGap,
    avatarSize: 108,
    cardSurfaceColor: BLOCK_TOKENS.background.card,
    cardBorder: { width: BLOCK_TOKENS.border.width, style: "solid", color: BLOCK_TOKENS.divider.color, radius: { topLeft: BLOCK_TOKENS.radius.card, topRight: BLOCK_TOKENS.radius.card, bottomRight: BLOCK_TOKENS.radius.card, bottomLeft: BLOCK_TOKENS.radius.card } },
    nameSize: BLOCK_TOKENS.typography.itemTitle.fontSize,
    fontSize: BLOCK_TOKENS.typography.caption.fontSize,
    accentColor: THEME_PRIMARY,
    dateColor: THEME_PRIMARY,
    buttonColor: THEME_PRIMARY,
    buttonTextColor: BRAND_FOREGROUND
  },
  // Sem valor no padrão: a faixa colorida e o confete só aparecem no card vertical quando alguém os escolheu.
  legacy: withHistory(before, {
    ...{
    cardBackgroundColor: [
      "#ec4899"
    ],
    showConfetti: [
      true
    ],
    headerSize: [
      16,
      32
    ],
    headerColor: [
      "#1f2937"
    ],
    textColor: [
      "#374151"
    ],
    backgroundColor: [
      "#ffffff",
      "#f9f9f9"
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
    showArrows: [
      true
    ],
    showDots: [
      true
    ],
    cardWidth: [
      240,
      300
    ],
    avatarSize: [
      80
    ],
    cardSurfaceColor: [
      "#ffffff"
    ],
    cardBorder: [
      {
        width: 0,
        style: "solid",
        color: "#e5e7eb",
        radius: {
          topLeft: 16,
          topRight: 16,
          bottomRight: 16,
          bottomLeft: 16
        }
      }
    ],
    "cardBorder.width": [
      0
    ],
    "cardBorder.style": [
      "solid"
    ],
    "cardBorder.color": [
      "#e5e7eb"
    ],
    "cardBorder.radius.topLeft": [
      16
    ],
    "cardBorder.radius.topRight": [
      16
    ],
    "cardBorder.radius.bottomRight": [
      16
    ],
    "cardBorder.radius.bottomLeft": [
      16
    ],
    nameSize: [
      15
    ],
    fontSize: [
      13
    ],
    buttonColor: [
      "#ec4899",
      "#d345f8"
    ],
    buttonTextColor: [
      "#ffffff"
    ]
  },
    ...{"accentColor": ["#ec4899"], "dateColor": ["#ec4899"], "margin": [{"top": 0, "right": 0, "bottom": 0, "left": 0}]},
  }),
  pairs: [["buttonColor", "buttonTextColor"]],
};
