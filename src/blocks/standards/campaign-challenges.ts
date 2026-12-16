import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const campaignChallenges: BlockStandard = {
  names: ["CampaignChallenges", "DesafiosDaCampanha"],
  props: {
    accentColor: BRAND_COLOR
  },
  legacy: {
    accentColor: [
      "#f97316"
    ]
  },
};
