import { THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, elementBorder } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS, weightName } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ titleColor: "#1f2937", fileTitleColor: "#111827", cardBackgroundColor: "#ffffff", margin: { top: 0, right: 0, bottom: 0, left: 0 } },
  ...{
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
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
    titleSize: 20,
    titleFontWeight: "bold",
    backgroundColor: "#ffffff"
  },
};

export const fileMedia: BlockStandard = {
  names: ["FileMedia"],
  // HCK-896: título 18 seminegrito, sem borda, cores pelo tema.
  props: { titleSize: T.title.fontSize, titleColor: THEME_TEXT, titleFontWeight: weightName(T.title.fontWeight), fileTitleColor: THEME_TEXT, cardBackgroundColor: BG.structure, margin: MARGIN, padding: FRAMED, border: elementBorder(), backgroundColor: BG.block },
  legacy: withHistory(before, {
    padding: [
      {
        top: 16,
        right: 16,
        bottom: 16,
        left: 16
      }
    ],
    "padding.top": [
      16
    ],
    "padding.right": [
      16
    ],
    "padding.bottom": [
      16
    ],
    "padding.left": [
      16
    ],
    border: [
      {
        width: 0,
        style: "solid",
        color: "#e5e7eb",
        radius: {
          topLeft: 8,
          topRight: 8,
          bottomRight: 8,
          bottomLeft: 8
        }
      }
    ],
    "border.width": [
      0
    ],
    "border.color": [
      "#e5e7eb"
    ],
    "border.radius.topLeft": [
      8
    ],
    "border.radius.topRight": [
      8
    ],
    "border.radius.bottomRight": [
      8
    ],
    "border.radius.bottomLeft": [
      8
    ],
    titleSize: [
      18,
      "lg"
    ],
    titleFontWeight: [
      "bold"
    ],
    backgroundColor: [
      "#ffffff"
    ]
  }),
};
