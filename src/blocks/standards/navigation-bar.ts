import { THEME_PRIMARY, THEME_TEXT } from "../brand";
import { MARGIN, elementBorder } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { background: BG, spacing: SP } = BLOCK_TOKENS;

/** O que o componente gravava antes da base (`craft.props`). */
const before = {
  backgroundColor: "#ffffff", textColor: "#1f272f", hoverTextColor: "#3b82f6", activeColor: "#3b82f6",
  margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 12, right: 16, bottom: 12, left: 16 },
  border: { width: 0, style: "solid", color: "#e5e7eb", radius: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 } },
};

export const navigationBar: BlockStandard = {
  names: ["NavigationBar", "Barra de Navegação"],
  // HCK-896: só cores do tema, espaço e canto da base. O tamanho do texto do menu é fixo no componente (sem prop).
  props: {
    backgroundColor: BG.block, textColor: THEME_TEXT, hoverTextColor: THEME_PRIMARY, activeColor: THEME_PRIMARY,
    margin: MARGIN, padding: { top: SP.itemGap, right: SP.framedPadding, bottom: SP.itemGap, left: SP.framedPadding }, border: elementBorder(),
  },
  legacy: withHistory(before, {}),
};
