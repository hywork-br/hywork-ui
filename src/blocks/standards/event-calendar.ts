import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const eventCalendar: BlockStandard = {
  names: ["EventCalendar", "Calendário de Eventos", "CalendarioDeEventos"],
  props: {
    accentColor: BRAND_COLOR,
    hoverColor: "#f3f4f6",
    borderColor: "#e5e7eb"
  },
  legacy: {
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
  },
};
