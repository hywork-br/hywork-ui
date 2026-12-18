import { FRAMED, MARGIN, elementBorder } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{  },
  ...{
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
    titleFontSize: 20
  },
};

export const rewardsMonthRanking: BlockStandard = {
  names: ["RewardsMonthRanking", "rewardsmonthranking"],
  // HCK-897: título 18, moldura branca.
  props: { titleFontSize: T.title.fontSize, margin: MARGIN, padding: FRAMED, border: elementBorder() },
  legacy: withHistory(before, {
    titleFontSize: [
      18
    ]
  }),
};
