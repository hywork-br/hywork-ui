import { THEME_TEXT } from "../brand";
import { FLUSH, MARGIN, elementBorder, oldWhiteBackground, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O que o componente gravava antes da base (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = { headerSize: 32, headerColor: "#1f2937", textColor: "#374151", fontSize: 14, backgroundColor: "transparent", margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 16, right: 16, bottom: 16, left: 16 }, border: { width: 0, style: "solid", color: "#e5e7eb", radius: { topLeft: 8, topRight: 8, bottomRight: 8, bottomLeft: 8 } }, background: oldWhiteBackground(0, "#f9fafb", 50) };

export const video: BlockStandard = {
  names: ["Video", "video"],
  // HCK-896: título 18, texto 14, sem fundo nem espaço interno.
  props: { headerSize: T.title.fontSize, headerColor: THEME_TEXT, textColor: THEME_TEXT, fontSize: T.body.fontSize, backgroundColor: BG.structure, background: solidBackground(BG.structure), margin: MARGIN, padding: FLUSH, border: elementBorder() },
  legacy: withHistory(before, {}),
};
