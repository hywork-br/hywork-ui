import { BRAND_COLOR, BRAND_FOREGROUND, THEME_PRIMARY } from "../brand";
import { MARGIN, elementBorder } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O padrão da HCK-137, que sai: seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
    backgroundColor: BRAND_COLOR,
    textColor: BRAND_FOREGROUND,
    borderRadius: 12,
    border: {
      width: 1,
      style: "solid",
      color: BRAND_COLOR,
      radius: {
        topLeft: 12,
        topRight: 12,
        bottomRight: 12,
        bottomLeft: 12
      }
    },
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  };

export const button: BlockStandard = {
  names: ["Button"],
  // HCK-895: raio dos botões e margem pela base; cores pelo tema.
  props: {
    backgroundColor: THEME_PRIMARY,
    textColor: BRAND_FOREGROUND,
    borderRadius: BLOCK_TOKENS.radius.button,
    border: elementBorder(BLOCK_TOKENS.radius.button),
    margin: MARGIN,
  },
  legacy: withHistory(before, {
    backgroundColor: [
      "#014973"
    ],
    textColor: [
      "#ffffff"
    ],
    borderRadius: [
      4
    ],
    "border.color": [
      "#014973"
    ],
    "border.radius.topLeft": [
      4
    ],
    "border.radius.topRight": [
      4
    ],
    "border.radius.bottomRight": [
      4
    ],
    "border.radius.bottomLeft": [
      4
    ],
    "border.width": [
      1
    ],
    "border.style": [
      "solid"
    ]
  }),
  pairs: [["backgroundColor", "textColor"]],
};
