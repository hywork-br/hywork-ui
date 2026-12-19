import { THEME_PRIMARY, THEME_TEXT } from "../brand";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

/** O padrão da HCK-137, que sai: seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
    headerSize: 20,
    headerColor: "#111827",
    fontSize: 14,
    textColor: "#374151",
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
    }
  };

export const birthdayList: BlockStandard = {
  names: ["BirthdayList"],
  // HCK-888: tipografia, espaço e borda pelos BLOCK_TOKENS; cor pelo tema.
  props: {
    headerSize: BLOCK_TOKENS.typography.title.fontSize,
    headerColor: THEME_TEXT,
    fontSize: BLOCK_TOKENS.typography.body.fontSize,
    textColor: THEME_TEXT,
    padding: { top: BLOCK_TOKENS.spacing.framedPadding, right: BLOCK_TOKENS.spacing.framedPadding, bottom: BLOCK_TOKENS.spacing.framedPadding, left: BLOCK_TOKENS.spacing.framedPadding },
    margin: { top: BLOCK_TOKENS.spacing.margin.top, right: BLOCK_TOKENS.spacing.margin.side, bottom: BLOCK_TOKENS.spacing.margin.bottom, left: BLOCK_TOKENS.spacing.margin.side },
    border: { width: BLOCK_TOKENS.border.width, style: "solid", color: BLOCK_TOKENS.divider.color, radius: { topLeft: BLOCK_TOKENS.radius.card, topRight: BLOCK_TOKENS.radius.card, bottomRight: BLOCK_TOKENS.radius.card, bottomLeft: BLOCK_TOKENS.radius.card } }
  },
  legacy: withHistory(before, {
    ...{
    headerSize: [
      32
    ],
    headerColor: [
      "#1f2937"
    ],
    fontSize: [
      14
    ],
    textColor: [
      "#374151"
    ],
    "padding.top": [
      0,
      16
    ],
    "padding.right": [
      20,
      16
    ],
    "padding.bottom": [
      0,
      16
    ],
    "padding.left": [
      20,
      16
    ],
    "border.width": [
      0,
      1
    ],
    "border.style": [
      "solid"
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
    ]
  },
    ...{"margin": [{"top": 0, "right": 0, "bottom": 0, "left": 0}]},
  }),
};
