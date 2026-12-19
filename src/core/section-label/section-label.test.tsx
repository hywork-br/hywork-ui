import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { standardProps } from "../block-element/standard";
import { SectionLabel } from "./index";

describe("SectionLabel", () => {
  it("[US05-1] chega Preenchida, com NOVA SEÇÃO, pequena (11px) e com 2px entre as letras", () => {
    render(<SectionLabel {...standardProps("SectionLabel")} />);
    const label = screen.getByText("NOVA SEÇÃO");
    expect(label).toHaveAttribute("data-variant", "filled");
    expect(label).toHaveStyle({ fontSize: "11px", letterSpacing: "2px" });
  });

  it("[US05-2] escreve em caixa alta o que foi digitado", () => {
    render(<SectionLabel text="nossa história" />);
    expect(screen.getByText("NOSSA HISTÓRIA")).toBeInTheDocument();
  });

  it("modelo Médio tem 12px, o Contorno usa a cor principal e o ícone vem antes do texto", () => {
    const { container } = render(<SectionLabel text="a" size="md" variant="outline" icon="star" accentColor="#ff0000" />);
    const label = container.querySelector("span")!;
    expect(label).toHaveStyle({ fontSize: "12px", color: "#ff0000" });
    expect(label.firstElementChild?.tagName.toLowerCase()).toBe("svg");
  });
});
