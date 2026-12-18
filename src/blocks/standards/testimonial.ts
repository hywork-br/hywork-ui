import type { BlockStandard } from "../standards";
import { elementBase } from "./element-base";

/** Elemento novo (HCK-889, US-13): sem padrão anterior, então `legacy` é vazio. */
export const testimonial: BlockStandard = {
  names: ["Testimonial"],
  props: {
    ...elementBase(),
    model: "highlight",
    columns: 3,
    items: [{ quote: "Escreva aqui a fala da pessoa, em até 300 caracteres.", name: "Nome da pessoa", role: "Cargo · Área" }],
  },
  legacy: {},
};
