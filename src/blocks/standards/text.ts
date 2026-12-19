import { THEME_TEXT } from "../brand";
import { FLUSH, MARGIN, sides } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS, weightName } from "../tokens";

const { typography: T } = BLOCK_TOKENS;

/** O que o editor grava hoje (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = {
  fontSize: 16,
  color: "#000000",
  margin: sides(20),
  padding: sides(20),
  textAlign: "left",
  fontWeight: "normal",
  lineHeight: 1.5,
  letterSpacing: 0,
  background: { color: "transparent", opacity: 1 },
  borderRadius: 0,
};

export const text: BlockStandard = {
  names: ["Text"],
  // HCK-895: elemento sem fundo: espaço interno 0, cor do texto do tema, 14px.
  props: { fontSize: T.body.fontSize, color: THEME_TEXT, fontWeight: weightName(T.body.fontWeight), margin: MARGIN, padding: FLUSH },
  legacy: withHistory(before, {}),
};
