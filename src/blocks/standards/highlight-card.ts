import { BLOCK_TOKENS } from "../tokens";
import type { BlockStandard } from "../standards";
import { elementBase } from "./element-base";

// Cor do texto, do título e do fundo dependem do modelo (branca no escuro), então o componente as deriva.
const { title: _title, titleColor: _titleColor, textColor: _textColor, backgroundColor: _background, ...base } = elementBase({ framed: true });

/** Elemento novo (HCK-889, US-08): sem padrão anterior, então `legacy` é vazio. */
export const highlightCard: BlockStandard = {
  names: ["HighlightCard"],
  props: {
    ...base,
    titleSize: BLOCK_TOKENS.typography.featureTitle.fontSize,
    model: "dark",
    overtitle: "Você sabia?",
    title: "Uma curiosidade que merece destaque",
    titleHighlight: "merece destaque",
    text: "Use este card para chamar atenção para uma informação importante no meio da página.",
    stats: [],
    badges: [],
    icon: "lightbulb",
    buttonLabel: "",
    buttonHref: "",
    buttonTarget: "_self",
  },
  legacy: {},
};
