import type { BlockStandard } from "../standards";
import { elementBase } from "./element-base";

/** Elemento novo (HCK-889, US-07): sem padrão anterior, então `legacy` é vazio. */
export const iconList: BlockStandard = {
  names: ["IconList"],
  props: {
    ...elementBase(),
    model: "simple",
    icon: "check",
    items: [
      { title: "Primeiro critério da lista" },
      { title: "Segundo critério da lista" },
      { title: "Terceiro critério da lista" },
    ],
  },
  legacy: {},
};
