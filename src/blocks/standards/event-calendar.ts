import { BRAND_FOREGROUND, THEME_PRIMARY, THEME_TEXT } from "../brand";
import { FRAMED, MARGIN, SOFT_PRIMARY, elementBorder, oldWhiteBackground, solidBackground } from "../frame";
import { withHistory } from "../legacy";
import type { BlockStandard } from "../standards";
import { BLOCK_TOKENS } from "../tokens";

const { typography: T, background: BG, divider: DV } = BLOCK_TOKENS;

/** O que o componente gravava antes da base (`craft.props`): a página que o tem sem escolha segue o padrão novo. */
const before = {
  headerSize: 32, headerColor: "#1f2937", textColor: "#374151", accentColor: "#3b82f6", eventTextColor: "#ffffff", todayColor: "#dbeafe",
  borderColor: "#e5e7eb", hoverColor: "#f3f4f6", fontSize: 14, eventSize: 11, backgroundColor: "#ffffff",
  margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 16, right: 16, bottom: 16, left: 16 },
  border: { width: 1, style: "solid", color: "#e5e7eb", radius: { topLeft: 8, topRight: 8, bottomRight: 8, bottomLeft: 8 } },
  background: oldWhiteBackground(0, "#f9fafb", 50),
};

export const eventCalendar: BlockStandard = {
  names: ["EventCalendar", "Calendário de Eventos", "CalendarioDeEventos"],
  // HCK-896: título 18/600, texto 14, evento 12, cores do tema, divisor no cinza da base, moldura branca sem borda de linha.
  props: {
    headerSize: T.title.fontSize, headerColor: THEME_TEXT, textColor: THEME_TEXT, accentColor: THEME_PRIMARY, eventTextColor: BRAND_FOREGROUND,
    todayColor: SOFT_PRIMARY, borderColor: DV.color, hoverColor: DV.color, fontSize: T.body.fontSize, eventSize: T.caption.fontSize,
    backgroundColor: BG.block, margin: MARGIN, padding: FRAMED, border: elementBorder(), background: solidBackground(BG.block),
  },
  // O laranja veio de uma versão anterior do componente.
  legacy: withHistory(before, { accentColor: ["#f97316"] }),
};
