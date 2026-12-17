import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { BlockFrame } from "./index";

describe("BlockFrame", () => {
  it("é branco, de canto 8, sem borda nem sombra, com respiro de 24", () => {
    render(<BlockFrame data-testid="f">Conteúdo</BlockFrame>);
    const c = screen.getByTestId("f").className;
    for (const k of ["bg-white", "rounded-md", "border-0", "shadow-none", "p-6"]) expect(c).toContain(k);
  });

  it("a escolha do administrador vence o padrão", () => {
    render(<BlockFrame data-testid="f" className="bg-gray-50 p-4" style={{ backgroundColor: "rgb(1, 2, 3)", borderRadius: 20 }} />);
    const f = screen.getByTestId("f");
    expect(f.className).toContain("bg-gray-50");
    expect(f.className).not.toContain("bg-white");
    expect(f.className).toContain("p-4");
    expect(f).toHaveStyle({ backgroundColor: "rgb(1, 2, 3)", borderRadius: "20px" });
  });
});

describe("BlockFrame variant=element", () => {
  it("segue os BLOCK_TOKENS: transparente, borda 1px #E5E7EB, canto 8, sem sombra, respiro 24", () => {
    render(<BlockFrame variant="element" data-testid="f" />);
    const { style } = screen.getByTestId("f");
    expect(style.backgroundColor).toBe("transparent");
    expect(style.border).toContain("1px solid");
    expect(style.borderColor || style.border).toMatch(/#E5E7EB|rgb\(229, 231, 235\)/i);
    expect(style.borderRadius).toBe("8px");
    expect(style.boxShadow).toBe("none");
    expect(style.padding).toBe("24px");
  });
});
