import { THEME_PRIMARY, THEME_TEXT } from "../brand";
import { MUTED_TEXT, elementBorder } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ titleColor: "#111827", nameColor: "#111827", textColor: "#6b7280", primaryColor: "#f59e0b", backgroundColor: "#ffffff", showShadow: true },
  ...{
    border: {
      width: 1,
      style: "solid",
      color: "#e5e7eb",
      radius: {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
    },
    showShadow: false,
    cardBackgroundColor: "#ffffff"
  },
};

export const destaqueColaboradores: BlockStandard = {
  names: ["DestaqueColaboradores"],
  // HCK-896: sem borda e sem sombra, cores do tema.
  props: { titleColor: THEME_TEXT, nameColor: THEME_TEXT, textColor: MUTED_TEXT, primaryColor: THEME_PRIMARY, backgroundColor: BG.block, cardBackgroundColor: BG.structure, border: elementBorder(), showShadow: false },
  legacy: withHistory(before, {
    border: [
      {
        width: 1,
        style: "solid",
        color: "#e5e7eb",
        radius: {
          topLeft: 8,
          topRight: 8,
          bottomRight: 8,
          bottomLeft: 8
        }
      }
    ],
    "border.color": [
      "#e5e7eb"
    ],
    "border.radius.bottomLeft": [
      8
    ],
    "border.radius.bottomRight": [
      8
    ],
    "border.radius.topLeft": [
      8
    ],
    "border.radius.topRight": [
      8
    ],
    "border.style": [
      "solid"
    ],
    "border.width": [
      1
    ],
    showShadow: [
      true
    ],
    cardBackgroundColor: [
      "#ffffff"
    ]
  }),
};
