import { BRAND_FOREGROUND, THEME_PRIMARY } from "../brand";
import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O que o componente gravava antes da base (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = { background: { type: "gradient", color: "#1f2937", image: { url: "", size: "cover", position: "center", repeat: "no-repeat" }, gradient: { type: "linear", angle: 135, colors: [{ color: "#1f2937", position: 0 }, { color: "#111827", position: 100 }] }, overlay: { enabled: false, color: "#000000", opacity: 0.3 } }, backgroundColor: "#1f2937", textColor: "#ffffff", accentColor: "#3b82f6", margin: { top: 10, right: 10, bottom: 10, left: 10 }, padding: { top: 40, right: 20, bottom: 40, left: 20 }, border: { width: 0, style: "solid", color: "#000000", radius: { topLeft: 20, topRight: 20, bottomRight: 20, bottomLeft: 20 } } };

export const footer: BlockStandard = {
  names: ["Footer", "Rodape"],
  // HCK-896: faixa na cor principal, texto com contraste, canto 8.
  props: { backgroundColor: THEME_PRIMARY, textColor: BRAND_FOREGROUND, accentColor: BRAND_FOREGROUND, background: solidBackground(THEME_PRIMARY), margin: MARGIN, padding: FRAMED, border: elementBorder() },
  legacy: withHistory(before, {}),
};
