import { THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, MUTED_TEXT, SOFT_PRIMARY } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS, weightName } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ itemSpacing: 8, contentSize: 14, sectionTitleColor: "#111827", sectionDescriptionColor: "#6b7280", margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 16, right: 16, bottom: 16, left: 16 } },
  ...{
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#f2f5f8",
    backgroundColor: "#ffffff",
    titleColor: "#1a1a1a",
    titleSize: 14,
    titleWeight: "semibold",
    titlePadding: 16,
    contentPadding: 12,
    contentSize: 14,
    textColor: "#666666",
    activeColor: "#f9fbfa",
    hoverColor: "#f8faf9",
    layout: "default",
    padding: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  },
};

export const accordionComponent: BlockStandard = {
  names: ["AccordionComponent"],
  // HCK-896: FAQ: item 14/500, texto 14, sem borda, canto 8, cores do tema.
  props: { borderRadius: BLOCK_TOKENS.radius.card, borderWidth: 0, borderColor: DV.color, backgroundColor: BG.block, titleColor: THEME_TEXT, titleSize: T.itemTitle.fontSize, titleWeight: weightName(T.itemTitle.fontWeight), titlePadding: SP.itemGap, contentPadding: 12, contentSize: T.body.fontSize, textColor: THEME_TEXT, activeColor: SOFT_PRIMARY, hoverColor: SOFT_PRIMARY, itemSpacing: SP.itemGap, sectionTitleColor: THEME_TEXT, sectionDescriptionColor: MUTED_TEXT, layout: "default", margin: MARGIN, padding: FRAMED },
  legacy: withHistory(before, {
    borderRadius: [
      8
    ],
    borderWidth: [
      1
    ],
    borderColor: [
      "#e5e7eb"
    ],
    backgroundColor: [
      "#ffffff"
    ],
    titleColor: [
      "#111827"
    ],
    titleSize: [
      16
    ],
    titleWeight: [
      "medium"
    ],
    titlePadding: [
      16
    ],
    contentPadding: [
      16
    ],
    contentSize: [
      14
    ],
    textColor: [
      "#374151"
    ],
    activeColor: [
      "#f3f4f6"
    ],
    hoverColor: [
      "#f9fafb"
    ],
    layout: [
      "default"
    ],
    padding: [
      {
        top: 16,
        right: 16,
        bottom: 16,
        left: 16
      }
    ]
  }),
};
