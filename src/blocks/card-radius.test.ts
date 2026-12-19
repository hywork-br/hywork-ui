import { describe, expect, it } from "vitest";
import { cardRadius } from "./frame";

describe("cardRadius (HCK-889, US-10)", () => {
  it("o canto padrão (8) segue o tema, com reserva de 8px", () => expect(cardRadius(8)).toBe("var(--hw-shape-radius, 8px)"));
  it("valor personalizado fica em px", () => {
    expect(cardRadius(16)).toBe("16px");
    expect(cardRadius(0)).toBe("0px");
  });
});
