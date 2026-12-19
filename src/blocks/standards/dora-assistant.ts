import { BRAND_FOREGROUND, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG } = BLOCK_TOKENS;

/** O que o componente mostrava e gravava antes da base (`craft.props`; o laranja do Hy era o visual padrão). */
const before = { titleColor: "#F15A24", buttonColor: "#F15A24", margin: { top: 0, right: 0, bottom: 0, left: 0 } };

export const doraAssistant: BlockStandard = {
  names: ["DoraAssistant", "Agente da intranet"],
  // HCK-896: título 18, texto 14, cores do tema no lugar do laranja, moldura branca.
  props: { titleFontSize: T.title.fontSize, descriptionFontSize: T.body.fontSize, titleColor: THEME_TEXT, textColor: THEME_TEXT, buttonColor: THEME_PRIMARY, backgroundColor: BG.block, margin: MARGIN, padding: FRAMED },
  legacy: withHistory(before, {}),
};
