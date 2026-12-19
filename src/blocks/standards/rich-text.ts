import { FLUSH, MARGIN, elementBorder } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";

/** O que o componente grava hoje (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = {
    margin: { top: 10, right: 10, bottom: 10, left: 10 },
    padding: { top: 10, right: 10, bottom: 10, left: 10 },
    backgroundColor: "transparent",
    border: { width: 0, style: "solid", color: "#e2e8f0", radius: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 } },
  };

export const richText: BlockStandard = {
  names: ["RichText"],
  // HCK-895: elemento sem fundo: espaço interno 0; o texto em si é HTML e não tem prop de tamanho nem de cor.
  props: {
    margin: MARGIN,
    padding: FLUSH,
    backgroundColor: "transparent",
    border: elementBorder(),
  },
  legacy: withHistory(before, {}),
};
