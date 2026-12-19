import { FLUSH, MARGIN } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O que o componente gravava antes da base (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = { margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 0, right: 0, bottom: 0, left: 0 } };

export const embedElement: BlockStandard = {
  names: ["EmbedElement", "Embed", "embed"],
  // HCK-896: sem espaço interno, margem 24 embaixo.
  props: { margin: MARGIN, padding: FLUSH },
  legacy: withHistory(before, {}),
};
