import { THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FLUSH, MARGIN, MUTED_TEXT } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS, weightName } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ separatorColor: "#6b7280", backgroundColor: "transparent", margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 8, right: 8, bottom: 8, left: 8 } },
  ...{
    fontSize: 14,
    fontWeight: "semibold",
    textColor: "#94a3b8",
    activeColor: "#334155",
    hoverColor: "#334155",
    iconColor: "#64748b"
  },
};

export const breadcrumb: BlockStandard = {
  names: ["Breadcrumb"],
  // HCK-896: texto 14 normal, cores do tema, sem espaço interno.
  props: { fontSize: T.body.fontSize, fontWeight: weightName(T.body.fontWeight), textColor: MUTED_TEXT, activeColor: THEME_TEXT, hoverColor: THEME_PRIMARY, iconColor: MUTED_TEXT, separatorColor: MUTED_TEXT, backgroundColor: BG.structure, margin: MARGIN, padding: FLUSH },
  legacy: withHistory(before, {
    fontSize: [
      14
    ],
    fontWeight: [
      "normal"
    ],
    textColor: [
      "#6b7280"
    ],
    activeColor: [
      "#1f272f"
    ],
    hoverColor: [
      "#3b82f6"
    ],
    iconColor: [
      "#6b7280"
    ]
  }),
};
