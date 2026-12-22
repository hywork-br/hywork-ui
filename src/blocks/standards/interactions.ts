import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

/** Os cinco blocos do grupo Interações têm a mesma moldura (HCK-917). */
export const interactions: BlockStandard = {
  names: ["InteractionPoll", "InteractionQuiz", "InteractionActivePolls", "InteractionActiveQuizzes", "InteractionMyPending"],
  props: {
    accentColor: BRAND_COLOR,
    backgroundColor: "#ffffff",
    padding: {
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }
  },
  legacy: {
    accentColor: [
      "#f97316"
    ],
    "padding.top": [
      24
    ],
    "padding.right": [
      0,
      24
    ],
    "padding.bottom": [
      24
    ],
    "padding.left": [
      0,
      24
    ]
  },
};
