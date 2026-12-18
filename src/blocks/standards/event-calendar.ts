import { BRAND_COLOR, THEME_PRIMARY } from "../brand";
import { SOFT_PRIMARY } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, spacing: SP, divider: DV } = BLOCK_TOKENS;

/** O padrão anterior (HCK-137 e o que o componente gravava): seus valores passam a `legacy` e a página que os tem segue o padrão novo. */
const before = {
  ...{ hoverColor: "#f3f4f6" },
  ...{
    accentColor: BRAND_COLOR,
    hoverColor: "#f3f4f6",
    borderColor: "#e5e7eb"
  },
};

export const eventCalendar: BlockStandard = {
  names: ["EventCalendar", "Calendário de Eventos", "CalendarioDeEventos"],
  // HCK-896: destaque no tema, divisor no cinza da base.
  props: { accentColor: THEME_PRIMARY, hoverColor: SOFT_PRIMARY, borderColor: DV.color },
  legacy: withHistory(before, {
    accentColor: [
      "#3b82f6",
      "#f97316"
    ],
    hoverColor: [
      "#f3f4f6"
    ],
    borderColor: [
      "#e5e7eb"
    ]
  }),
};
