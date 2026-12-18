import { THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ titleColor: "#111827", titleSize: 24, margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 16, right: 16, bottom: 16, left: 16 } },
  ...{
    titleSize: 20
  },
};

export const academyElement: BlockStandard = {
  names: ["AcademyElement", "Academy", "AcademyPage"],
  // HCK-897: título 18, moldura branca.
  props: { titleSize: T.title.fontSize, titleColor: THEME_TEXT, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block), },
  legacy: withHistory(before, {
    titleSize: [
      24
    ]
  }),
};
