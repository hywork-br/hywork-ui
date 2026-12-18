import { describe, expect, it } from "vitest";

import { formatDateTime } from "./index";

describe("formatDateTime", () => {
  it("data com hora: 12 de mar. 2026 às 14:30", () => {
    expect(formatDateTime(new Date(2026, 2, 12, 14, 30))).toBe("12 de mar. 2026 às 14:30");
  });

  it("hora e minuto com zero à esquerda, dia sem", () => {
    expect(formatDateTime(new Date(2026, 0, 5, 9, 5))).toBe("5 de jan. 2026 às 09:05");
  });

  it("time: false tira a hora", () => {
    expect(formatDateTime(new Date(2026, 2, 12, 14, 30), { time: false })).toBe("12 de mar. 2026");
  });

  it("data de calendário não anda de dia com o fuso e não tem hora", () => {
    expect(formatDateTime("2026-03-12")).toBe("12 de mar. 2026");
  });

  it("ISO com horário sai no fuso de quem lê", () => {
    const iso = new Date(2026, 2, 12, 14, 30).toISOString();
    expect(formatDateTime(iso)).toBe("12 de mar. 2026 às 14:30");
  });

  it("valor vazio ou inválido devolve texto vazio", () => {
    expect(formatDateTime(null)).toBe("");
    expect(formatDateTime("")).toBe("");
    expect(formatDateTime("nada")).toBe("");
  });
});
