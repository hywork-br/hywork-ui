import { THEME_TEXT } from "../brand";
import { FLUSH, MARGIN, elementBorder } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O que o componente grava hoje (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = {
    headerSize: 32,
    headerColor: "#1f2937",
    textColor: "#374151",
    fontSize: 14,
    borderRadius: 0,
    shadow: "none",
    margin: { top: 16, right: 0, bottom: 16, left: 0 },
    padding: { top: 0, right: 0, bottom: 0, left: 0 },
    border: { width: 0, style: "solid", color: "#000000", radius: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 } },
  };

export const image: BlockStandard = {
  names: ["Image"],
  // HCK-895: título 18px, texto 14px, canto de 8 e nenhuma sombra; cores pelo tema.
  props: {
    headerSize: BLOCK_TOKENS.typography.title.fontSize,
    headerColor: THEME_TEXT,
    textColor: THEME_TEXT,
    fontSize: BLOCK_TOKENS.typography.body.fontSize,
    borderRadius: BLOCK_TOKENS.radius.card,
    shadow: "none",
    margin: MARGIN,
    padding: FLUSH,
    border: elementBorder(),
  },
  legacy: withHistory(before, {}),
};
