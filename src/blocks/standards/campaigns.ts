import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const campaigns: BlockStandard = {
  names: ["Campaigns", "Campanhas", "CampaignBanner", "CampaignCatalog", "CampaignsPortal", "CampaignCatalogue", "Campaign"],
  props: {
    accentColor: BRAND_COLOR,
    cardBackgroundColor: "#ffffff"
  },
  legacy: {
    accentColor: [
      "#f97316"
    ],
    cardBackgroundColor: [
      "#ffffff"
    ]
  },
};
