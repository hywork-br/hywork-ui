import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const engagedRanking: BlockStandard = {
  names: ["EngagedRanking", "RankingDeEngajados", "Ranking de Engajados", "engagedranking", "rankingdeengajados", "rankingengajados"],
  props: {
    accentColor: BRAND_COLOR,
    backgroundColor: "#ffffff",
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    }
  },
  legacy: {
    accentColor: [
      "#f97316"
    ],
    backgroundColor: [
      "#ffffff"
    ],
    padding: [
      {
        top: 24,
        right: 0,
        bottom: 24,
        left: 0
      }
    ]
  },
};
