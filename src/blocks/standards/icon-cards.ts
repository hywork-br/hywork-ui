import type { BlockStandard } from "../standards";
import { elementBase } from "./element-base";

/** Elemento novo (HCK-889, US-04): sem padrão anterior, então `legacy` é vazio. */
export const iconCards: BlockStandard = {
  names: ["IconCards"],
  props: {
    ...elementBase(),
    model: "side",
    columns: 3,
    align: "left",
    centerLastRow: false,
    items: [
      { icon: "award", iconBackground: "light", title: "Marca", text: "Descreva o primeiro pilar em poucas palavras." },
      { icon: "factory", iconBackground: "light", title: "Indústria", text: "Descreva o segundo pilar em poucas palavras." },
      { icon: "store", iconBackground: "light", title: "Varejo", text: "Descreva o terceiro pilar em poucas palavras." },
    ],
  },
  legacy: {},
};
