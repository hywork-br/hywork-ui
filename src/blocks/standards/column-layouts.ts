import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O que o componente grava hoje (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = {
    padding: 16,
    gap: 16,
  };

export const columnLayouts: BlockStandard = {
  names: ["TwoEqualColumns", "ThreeEqualColumns", "SidebarMainLayout", "ThreeColumnsWideCenter"],
  // HCK-895: estrutura sem espaço interno; o espaço entre colunas é o entre itens.
  props: {
    padding: BLOCK_TOKENS.spacing.structurePadding,
    gap: BLOCK_TOKENS.spacing.itemGap,
  },
  legacy: withHistory(before, {}),
};
