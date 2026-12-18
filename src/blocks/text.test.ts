import { describe, expect, it } from "vitest";
import { THEME_TEXT } from "./index";
import { props, resolved } from "./onda-helpers";

describe("padrão do Texto (HCK-895)", () => {
  it("padrão novo: cor do tema, 14px, 20 de espaço interno e sem hex", () => {
    expect(props("Text")).toMatchObject({ fontSize: 14, color: THEME_TEXT, fontWeight: "normal", padding: { top: 20, left: 20 }, margin: { top: 0, bottom: 24 } });
    expect(JSON.stringify(props("Text"))).not.toMatch(/#[\da-f]{3,8}\b/i);
  });
  it("página com os valores antigos segue o padrão; personalizado fica", () => {
    expect(resolved("Text", { fontSize: 16, color: "#000000" })).toMatchObject({ fontSize: 14, color: THEME_TEXT });
    expect(resolved("Text", { fontSize: 20, color: "#ff0000" })).toMatchObject({ fontSize: 20, color: "#ff0000" });
  });
});
