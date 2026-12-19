import { FLUSH, MARGIN } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";

/** O que o componente gravava antes da base (`craft.props`). */
const before = { borderRadius: "16px", margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 0, right: 0, bottom: 0, left: 0 } };

export const forumComponent: BlockStandard = {
  names: ["ForumComponent", "forumcomponent", "forum"],
  // HCK-896: o fórum é um quadro de outra página: sem espaço interno, canto 8, margem 24 embaixo.
  props: { borderRadius: "8px", margin: MARGIN, padding: FLUSH },
  legacy: withHistory(before, {}),
};
