import { BRAND_COLOR, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ textColor: "#0f172a", backgroundColor: "#ffffff", margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 24, right: 0, bottom: 24, left: 0 } },
  ...{
    accentColor: BRAND_COLOR,
    columns: 1
  },
};

export const campaignChallenges: BlockStandard = {
  names: ["CampaignChallenges", "DesafiosDaCampanha"],
  // HCK-896: cores do tema (era laranja fixo), moldura branca.
  props: { accentColor: THEME_PRIMARY, textColor: THEME_TEXT, backgroundColor: BG.block, columns: 1, margin: MARGIN, padding: FRAMED },
  legacy: withHistory(before, {
    accentColor: [
      "#f97316"
    ],
    columns: [
      3
    ]
  }),
};
