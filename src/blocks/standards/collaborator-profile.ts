import { THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder, oldWhiteBackground, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O que o componente gravava antes da base (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = { primaryColor: "#8B5CF6", textColor: "#374151", backgroundColor: "#ffffff", margin: { top: 16, right: 16, bottom: 16, left: 16 }, padding: { top: 24, right: 24, bottom: 24, left: 24 }, border: { width: 1, style: "solid", color: "#e5e7eb", radius: { topLeft: 12, topRight: 12, bottomRight: 12, bottomLeft: 12 } }, background: oldWhiteBackground(90, "#f9fafb") };

export const collaboratorProfile: BlockStandard = {
  names: ["CollaboratorProfile"],
  // HCK-896: moldura branca, cores do tema.
  props: { primaryColor: THEME_PRIMARY, textColor: THEME_TEXT, backgroundColor: BG.block, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block), },
  legacy: withHistory(before, {}),
};
