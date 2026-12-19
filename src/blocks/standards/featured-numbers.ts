import { THEME_PRIMARY } from "../brand";
import type { BlockStandard } from "../standards";
import { elementBase } from "./element-base";

/** Elemento novo (HCK-889, US-06): sem padrão anterior, então `legacy` é vazio. */
export const featuredNumbers: BlockStandard = {
  names: ["FeaturedNumbers"],
  props: {
    ...elementBase(),
    model: "inline",
    columns: 3,
    valueSize: "display",
    valueColor: THEME_PRIMARY,
    items: [
      { value: "60", caption: "anos de história" },
      { value: "+162%", caption: "de crescimento no e-commerce" },
      { value: "97%", caption: "de satisfação", overtitle: "NPS acima de" },
    ],
  },
  legacy: {},
};
