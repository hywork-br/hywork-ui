import { describe, expect, it } from "vitest";
import { blockStandards } from "./index";

/** PO, 18/12/2026 (HCK-888): todo elemento novo nasce com 20 nos 4 lados; só a coluna interna das colunas fica com 0. */
describe("espaço interno padrão (HCK-888)", () => {
  it("todo padrão com espaço interno usa 20 em cada lado", () => {
    for (const standard of blockStandards) {
      const padding = (standard.props as Record<string, unknown>).padding;
      if (padding === undefined || standard.names.includes("TwoEqualColumns")) continue;
      expect(padding, standard.names[0]).toEqual(typeof padding === "number" ? 20 : { top: 20, right: 20, bottom: 20, left: 20 });
    }
  });
});
