import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const heroSection: BlockStandard = {
  names: ["HeroSection"],
  props: {
    primaryButtonColor: BRAND_COLOR
  },
  legacy: {
    primaryButtonColor: [
      "#014973"
    ]
  },
};
