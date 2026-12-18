import type { BlockStandard } from "../standards";
import { elementBase } from "./element-base";

const { textColor, accentColor, margin } = elementBase();

/** Elemento novo (HCK-889, US-05): sem padrão anterior, então `legacy` é vazio. */
export const sectionLabel: BlockStandard = {
  names: ["SectionLabel"],
  props: { text: "NOVA SEÇÃO", variant: "filled", icon: "", size: "sm", align: "left", textColor, accentColor, margin },
  legacy: {},
};
