import type { BlockStandard } from "../standards";
import { elementBase } from "./element-base";

/** Elemento novo (HCK-889, US-12): sem padrão anterior, então `legacy` é vazio. */
export const logoGrid: BlockStandard = {
  names: ["LogoGrid"],
  props: { ...elementBase(), items: [], columns: 4, logoHeight: 56, tone: "original", background: "none" },
  legacy: {},
};
