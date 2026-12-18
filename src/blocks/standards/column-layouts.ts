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
  // HCK-888 (18/12/2026): o espaço de 20 é do Container e dos elementos; a coluna interna fica com 0 para não dobrar.
  props: {
    padding: 0,
    gap: BLOCK_TOKENS.spacing.itemGap,
  },
  legacy: withHistory(before, {}),
};
