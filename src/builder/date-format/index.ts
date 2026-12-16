const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

const pad = (n: number) => String(n).padStart(2, "0");
const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

export interface FormatDateTimeOptions {
  /** `false` esconde a hora. Padrão: mostra, exceto em data de calendário ("2026-03-12"). */
  time?: boolean;
}

/**
 * "12 de mar. 2026 às 14:30" (PO, HCK-137, opção C); sem hora, "12 de mar. 2026".
 *
 * Instante (`Date`, número ou ISO com horário) sai no fuso de quem lê. Data de
 * calendário ("2026-03-12", sem horário) não é um instante: sai no mesmo dia em
 * qualquer fuso e sem hora. Valor inválido devolve "".
 */
export function formatDateTime(value: Date | string | number | null | undefined, options: FormatDateTimeOptions = {}): string {
  if (value === null || value === undefined || value === "") return "";
  const dateOnly = typeof value === "string" ? DATE_ONLY.exec(value) : null;
  const date = dateOnly ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3])) : new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const day = `${date.getDate()} de ${MONTHS[date.getMonth()]}. ${date.getFullYear()}`;
  const withTime = options.time ?? !dateOnly;
  return withTime ? `${day} às ${pad(date.getHours())}:${pad(date.getMinutes())}` : day;
}
