import type { BlockStandard } from "../standards";
import { elementBase } from "./element-base";

const { textColor, accentColor, margin } = elementBase();

/** Elemento novo (HCK-889, US-05): sem padrão anterior, então `legacy` é vazio. */
export const badgeGroup: BlockStandard = {
  names: ["BadgeGroup"],
  props: {
    items: [
      { text: "Própria fábrica", icon: "factory" },
      { text: "Qualidade", icon: "shield-check" },
      { text: "Indústria", icon: "building" },
    ],
    variant: "soft",
    shape: "rounded",
    fontSize: 12,
    fontWeight: "medium",
    itemSpacing: 8,
    textColor,
    accentColor,
    margin,
  },
  legacy: {},
};
