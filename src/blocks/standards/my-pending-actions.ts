import { THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O padrão da HCK-137, que sai: seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
    border: {
      width: 0,
      style: "solid",
      color: "#e5e7eb",
      radius: {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
    },
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  };

export const myPendingActions: BlockStandard = {
  names: ["MyPendingActions", "MinhasPendencias", "mypendingactions", "minhaspendencias"],
  // HCK-895: tamanhos pela base; botões e filtro seguem a cor principal pelo token do componente.
  props: {
    titleFontSize: BLOCK_TOKENS.typography.title.fontSize,
    subtitleFontSize: BLOCK_TOKENS.typography.subtitle.fontSize,
    descriptionFontSize: BLOCK_TOKENS.typography.body.fontSize,
    titleColor: THEME_TEXT,
    textColor: THEME_TEXT,
    margin: MARGIN,
    border: elementBorder(),
    padding: FRAMED,
  },
  legacy: withHistory(before, {}),
};
