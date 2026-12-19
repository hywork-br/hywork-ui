import { BRAND_FOREGROUND, THEME_PRIMARY, withAlpha } from "../brand";
import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O que o componente grava hoje (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = {
    titleFontSize: 36,
    subtitleFontSize: 18,
    margin: { top: 0, right: 20, bottom: 0, left: 20 },
    padding: { top: 20, right: 20, bottom: 20, left: 20 },
    border: { width: 0, style: "solid", color: "#000000", radius: { topLeft: 20, topRight: 20, bottomRight: 20, bottomLeft: 20 } },
    backgroundColor: "#014973",
    background: {
      type: "color",
      color: "#014973",
      image: { url: "", size: "cover", position: "center", repeat: "no-repeat" },
      gradient: { type: "linear", angle: 90, colors: [{ color: "#014973", position: 0 }, { color: "#0277bd", position: 100 }] },
      overlay: { enabled: true, color: "#000000", opacity: 0.5 },
    },
    textColor: "#ffffff",
    buttonColor: "#ffffff",
    buttonTextColor: "#014973",
  };

export const banner: BlockStandard = {
  names: ["Banner"],
  // HCK-895: tamanhos, espaço e borda pelos BLOCK_TOKENS; fundo e texto pelo tema.
  props: {
    titleFontSize: BLOCK_TOKENS.typography.featureTitle.fontSize,
    subtitleFontSize: BLOCK_TOKENS.typography.subtitle.fontSize,
    margin: MARGIN,
    padding: FRAMED,
    border: elementBorder(),
    backgroundColor: THEME_PRIMARY,
    background: solidBackground(THEME_PRIMARY, withAlpha(THEME_PRIMARY, 0.7), { enabled: true, opacity: 0.5 }),
    textColor: BRAND_FOREGROUND,
    // Botão invertido sobre o fundo da cor principal: fundo claro ou escuro (o que contrasta), texto na cor principal.
    buttonColor: BRAND_FOREGROUND,
    buttonTextColor: THEME_PRIMARY,
  },
  legacy: withHistory(before, {}),
  pairs: [["background", "textColor"], ["backgroundColor", "textColor"], ["buttonColor", "buttonTextColor"]],
};
