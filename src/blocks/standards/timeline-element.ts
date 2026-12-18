import type { BlockStandard } from "../standards";
import { elementBase } from "./element-base";

/** Elemento novo (HCK-889, US-03): sem padrão anterior, então `legacy` é vazio. */
export const timelineElement: BlockStandard = {
  names: ["TimelineElement"],
  props: {
    ...elementBase(),
    model: "numbered",
    columns: 3,
    markerStyle: "circle",
    lineStyle: "dashed",
    order: "oldest",
    numbering: "1",
    items: [
      { title: "O começo", text: "Conte aqui como tudo começou." },
      { title: "Aprendendo o ofício", text: "Descreva a segunda etapa da história." },
      { title: "Nasce a empresa", text: "Termine com o marco mais importante." },
    ],
  },
  legacy: {},
};
