import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const campaignRanking: BlockStandard = {
  names: ["CampaignRanking", "RankingDaCampanha"],
  props: {
    accentColor: BRAND_COLOR
  },
  legacy: {
    accentColor: [
      "#f97316"
    ]
  },
};
