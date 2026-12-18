import { BRAND_COLOR, BRAND_FOREGROUND, THEME_PRIMARY, withAlpha } from "../brand";
import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O padrão da HCK-137, que sai: seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
    primaryButtonColor: BRAND_COLOR,
    backgroundColor: "#ffffff",
    background: {
      type: "color",
      color: "#ffffff",
      image: { url: "https://images.unsplash.com/photo-1735825764457-ffdf0b5aa5dd?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", size: "cover", position: "center", repeat: "no-repeat" },
      gradient: { type: "linear", angle: 90, colors: [{ color: "#ffffff", position: 0 }, { color: "#f1f5f9", position: 100 }] },
      overlay: { enabled: false, color: "#000000", opacity: 0.5 },
    },
    textColor: "#1f272f",
    primaryButtonTextColor: "#ffffff",
    secondaryButtonColor: "#dfe4ea",
    secondaryButtonTextColor: "#1f272f",
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    padding: { top: 10, right: 20, bottom: 10, left: 20 },
    border: { width: 0, style: "solid", color: "#000000", radius: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 } },
    imageBorderRadius: 0,
  };

export const heroSection: BlockStandard = {
  names: ["HeroSection"],
  // HCK-895: faixa de destaque: fundo na cor principal, texto e botões que contrastam.
  props: {
    backgroundColor: THEME_PRIMARY,
    background: solidBackground(THEME_PRIMARY, withAlpha(THEME_PRIMARY, 0.7)),
    textColor: BRAND_FOREGROUND,
    // Botão principal invertido sobre o fundo da cor principal; o secundário é um véu do texto.
    primaryButtonColor: BRAND_FOREGROUND,
    primaryButtonTextColor: THEME_PRIMARY,
    secondaryButtonColor: withAlpha(BRAND_FOREGROUND, BLOCK_TOKENS.alpha.badge * 2),
    secondaryButtonTextColor: BRAND_FOREGROUND,
    margin: MARGIN,
    padding: FRAMED,
    border: elementBorder(),
    imageBorderRadius: BLOCK_TOKENS.radius.card,
  },
  legacy: withHistory(before, {
    primaryButtonColor: [
      "#014973"
    ]
  }),
  pairs: [["background", "textColor"], ["backgroundColor", "textColor"], ["primaryButtonColor", "primaryButtonTextColor"], ["secondaryButtonColor", "secondaryButtonTextColor"]],
};
