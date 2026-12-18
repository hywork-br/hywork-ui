import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { textStyleClassName } from "../../blocks/index";
import { ElementShell } from "./index";
import { standardProps } from "./standard";

const title = () => screen.getByRole("heading", { level: 3 });

describe("estilo de texto do tema no título (HCK-898)", () => {
  it("mapa de chaves para classes; chave inválida não vira classe", () => {
    expect(textStyleClassName("title_large")).toBe("hw-text-title-large");
    expect(textStyleClassName("display")).toBe("hw-text-display");
    expect(textStyleClassName("foo")).toBeUndefined();
    expect(textStyleClassName(undefined)).toBeUndefined();
  });

  it("com estilo: classe presente e sem tipografia inline", () => {
    render(<ElementShell name="X" title="Olá" titleTextStyle="subtitle" />);
    expect(title()).toHaveClass("hw-text-subtitle");
    expect(title().style.fontSize).toBe("");
    expect(title().style.fontWeight).toBe("");
    expect(title().style.color).toBe("");
  });

  it("estilo + defaults do standard: a classe vale, sem inline", () => {
    const { titleSize, titleWeight, titleColor } = standardProps("IconList");
    render(<ElementShell name="X" title="Olá" titleTextStyle="title" titleSize={titleSize} titleWeight={titleWeight} titleColor={titleColor} />);
    expect(title()).toHaveClass("hw-text-title");
    expect(title().style.fontSize).toBe("");
    expect(title().style.fontWeight).toBe("");
    expect(title().style.color).toBe("");
  });

  it("estilo + titleSize 24: 24 inline, o resto da classe", () => {
    render(<ElementShell name="X" title="Olá" titleTextStyle="title" titleSize={24} titleWeight="semibold" />);
    expect(title()).toHaveStyle({ fontSize: "24px" });
    expect(title().style.fontWeight).toBe("");
  });

  it("titleSize, titleWeight e titleColor explícitos vencem a classe", () => {
    render(<ElementShell name="X" title="Olá" titleTextStyle="title" titleSize={30} titleWeight="bold" titleColor="#ff0000" />);
    expect(title()).toHaveClass("hw-text-title");
    expect(title()).toHaveStyle({ fontSize: "30px", fontWeight: "700", color: "#ff0000" });
  });

  it("sem estilo, segue o padrão 18px seminegrito", () => {
    render(<ElementShell name="X" title="Olá" />);
    expect(title()).toHaveStyle({ fontSize: "18px", fontWeight: "600" });
  });
});
