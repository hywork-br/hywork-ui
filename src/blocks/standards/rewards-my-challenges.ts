import type { BlockStandard } from "../standards";

export const rewardsMyChallenges: BlockStandard = {
  names: ["RewardsMyChallenges", "rewardsmychallenges"],
  props: {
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
  legacy: {
    titleFontSize: [
      18
    ]
  },
};
