import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

/** Os cinco blocos do grupo Interações têm a mesma moldura (HCK-917). */
export const interactions: BlockStandard = {
  names: ["InteractionPoll", "InteractionQuiz", "InteractionActivePolls", "InteractionActiveQuizzes", "InteractionMyPending"],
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
    "padding.right": [
      0
    ],
    "padding.left": [
      0
    ]
  },
};
