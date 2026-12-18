import { THEME_PRIMARY } from "../brand";
import { FRAMED, elementBorder } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ accentColor: null },
  ...{
    backgroundColor: "#ffffff",
    border: {
      width: 0,
      style: "solid",
      color: "#e5e7eb",
      radius: {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
    },
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    titleFontSize: 20,
    descriptionFontSize: 14
  },
};

export const organograma: BlockStandard = {
  names: ["Organograma"],
  // HCK-896: título 18, texto 14, destaque no tema.
  props: { backgroundColor: BG.block, border: elementBorder(), padding: FRAMED, titleFontSize: T.title.fontSize, descriptionFontSize: T.body.fontSize, accentColor: THEME_PRIMARY },
  legacy: withHistory(before, {
    backgroundColor: [
      null
    ],
    border: [
      null
    ],
    "border.color": [],
    "border.radius.bottomLeft": [],
    "border.radius.bottomRight": [],
    "border.radius.topLeft": [],
    "border.radius.topRight": [],
    "border.style": [],
    "border.width": [],
    padding: [
      {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }
    ],
    "padding.bottom": [
      0
    ],
    "padding.left": [
      0
    ],
    "padding.right": [
      0
    ],
    "padding.top": [
      0
    ],
    titleFontSize: [
      null
    ],
    descriptionFontSize: [
      null
    ]
  }),
};
