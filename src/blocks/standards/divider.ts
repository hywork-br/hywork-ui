import { THEME_BACKGROUND } from "../brand";
import { FLUSH, MARGIN, MUTED_TEXT } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS, weightName } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O que o componente gravava antes da base (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = { color: "#e5e7eb", iconColor: "#6b7280", iconBackgroundColor: "#ffffff", textColor: "#6b7280", textSize: 14, textWeight: "medium", textBackgroundColor: "#ffffff", margin: { top: 20, right: 0, bottom: 20, left: 0 }, padding: { top: 0, right: 0, bottom: 0, left: 0 } };

export const divider: BlockStandard = {
  names: ["Divider", "Divisor"],
  // HCK-896: divisor no cinza da base, texto de apoio 14.
  props: { color: DV.color, thickness: DV.width, iconColor: MUTED_TEXT, iconBackgroundColor: THEME_BACKGROUND, textColor: MUTED_TEXT, textSize: T.body.fontSize, textWeight: weightName(T.body.fontWeight), textBackgroundColor: THEME_BACKGROUND, margin: MARGIN, padding: FLUSH },
  legacy: withHistory(before, {}),
};
