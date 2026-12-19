import { THEME_PRIMARY, THEME_TEXT } from "../brand";
import { BLOCK_TOKENS, weightName } from "../tokens";

const { spacing, border, divider, radius, typography } = BLOCK_TOKENS;
const sides = (value: number) => ({ top: value, right: value, bottom: value, left: value });

/**
 * As props de aparência que todo elemento novo do construtor tem (HCK-889, base da HCK-888): título,
 * cores do tema, espaço, borda e fundo, tudo pelos BLOCK_TOKENS. `framed` é o elemento com fundo próprio
 * (24 de respiro); sem ele, o respiro é 0. A cor secundária não entra em parte alguma (PO, 17/12/2026).
 */
export const elementBase = ({ framed = false } = {}) => ({
  title: "",
  titleColor: THEME_TEXT,
  titleSize: typography.title.fontSize,
  titleWeight: weightName(typography.title.fontWeight),
  textColor: THEME_TEXT,
  accentColor: THEME_PRIMARY,
  padding: sides(framed ? spacing.framedPadding : spacing.structurePadding),
  margin: { top: spacing.margin.top, right: spacing.margin.side, bottom: spacing.margin.bottom, left: spacing.margin.side },
  border: {
    width: border.width,
    style: "solid",
    color: divider.color,
    radius: { topLeft: radius.card, topRight: radius.card, bottomRight: radius.card, bottomLeft: radius.card },
  },
  // Moldura branca só no elemento com fundo próprio; os outros ficam sem fundo (estrutura).
  backgroundColor: framed ? BLOCK_TOKENS.background.block : BLOCK_TOKENS.background.structure,
  itemSpacing: spacing.itemGap,
  itemBorderWidth: border.width,
  itemBorderColor: divider.color,
});
