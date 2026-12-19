import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BlockIcon, isSvgIconUrl } from "./icons";

describe("BlockIcon", () => {
  it("nome da biblioteca desenha o ícone", () => {
    const { container } = render(<BlockIcon name="check" />);
    expect(container.querySelector("svg")).not.toBeNull();
    expect(container.querySelector("[data-icon-url]")).toBeNull();
  });

  it("URL de SVG vira máscara sobre currentColor", () => {
    const { container } = render(<BlockIcon name="https://cdn.exemplo.com/i/logo.svg" size={24} />);
    const el = container.querySelector("[data-icon-url]") as HTMLElement;
    expect(el).not.toBeNull();
    expect(container.querySelector("svg")).toBeNull();
    expect(el.style.backgroundColor).toBe("currentcolor");
    expect(el.getAttribute("style")).toContain("logo.svg");
    expect(el.style.width).toBe("24px");
  });

  it("aceita caminho do site e rejeita o que não é SVG", () => {
    expect(isSvgIconUrl("/uploads/a.svg")).toBe(true);
    expect(isSvgIconUrl("https://x.com/a.svg?v=2")).toBe(true);
    expect(isSvgIconUrl("//evil.com/a.svg")).toBe(false);
    expect(isSvgIconUrl("http://x.com/a.svg")).toBe(false);
    expect(isSvgIconUrl("https://x.com/a.png")).toBe(false);
    expect(isSvgIconUrl("nome-solto")).toBe(false);
  });
});
