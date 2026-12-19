import { FLUSH, MARGIN } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O que o componente grava hoje (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = {
    padding: { top: 16, right: 16, bottom: 16, left: 16 },
    margin: { top: 20, right: 20, bottom: 20, left: 20 },
    backgroundColor: "#ffffff",
    borderRadius: 0,
    borderWidth: 0,
  };

export const container: BlockStandard = {
  names: ["Container"],
  // HCK-895: estrutura sem espaço interno; o espaço fica nos elementos de dentro.
  props: {
    padding: FLUSH,
    margin: MARGIN,
    backgroundColor: BLOCK_TOKENS.background.card,
    borderRadius: BLOCK_TOKENS.radius.card,
    borderWidth: 0,
  },
  legacy: withHistory(before, {}),
};
