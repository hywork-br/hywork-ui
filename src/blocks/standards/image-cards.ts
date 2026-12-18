import type { BlockStandard } from "../standards";
import { elementBase } from "./element-base";

// Sem endereço de imagem: o card nasce com o espaço da foto e o editor pede a imagem antes de salvar.
/** Elemento novo (HCK-889, US-11): sem padrão anterior, então `legacy` é vazio. */
export const imageCards: BlockStandard = {
  names: ["ImageCards"],
  props: {
    ...elementBase(),
    model: "top",
    columns: 3,
    aspect: "16:9",
    linkMode: "card",
    items: [
      { title: "Primeiro card", text: "Apresente um benefício, programa ou campanha." },
      { title: "Segundo card", text: "Apresente um benefício, programa ou campanha." },
      { title: "Terceiro card", text: "Apresente um benefício, programa ou campanha." },
    ],
  },
  legacy: {},
};
