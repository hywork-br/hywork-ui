import { BRAND_COLOR, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O padrão da HCK-137, que sai: seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
    accentColor: BRAND_COLOR,
    cardBackgroundColor: "#ffffff",
    textColor: "#0f172a",
    backgroundColor: "#ffffff",
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    padding: { top: 24, right: 0, bottom: 24, left: 0 },
  };

export const campaigns: BlockStandard = {
  names: ["Campaigns", "Campanhas", "CampaignBanner", "CampaignCatalog", "CampaignsPortal", "CampaignCatalogue", "Campaign"],
  // HCK-895: cores pelo tema, espaço pela base.
  props: {
    accentColor: THEME_PRIMARY,
    textColor: THEME_TEXT,
    backgroundColor: BLOCK_TOKENS.background.block,
    // O componente compara com "#ffffff" em minúsculas para decidir se o card usa o degradê próprio.
    cardBackgroundColor: BLOCK_TOKENS.background.card.toLowerCase(),
    margin: MARGIN,
    padding: FRAMED,
  },
  legacy: withHistory(before, {
    accentColor: [
      "#f97316"
    ],
    cardBackgroundColor: [
      "#ffffff"
    ]
  }),
};
