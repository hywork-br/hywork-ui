import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { standardProps } from "../block-element/standard";
import { FeaturedNumbers } from "./index";

const base = standardProps("FeaturedNumbers");

describe("FeaturedNumbers", () => {
  it("[US06-1] chega com 3 números no modelo Em linha", () => {
    render(<FeaturedNumbers {...base} />);
    expect(document.querySelector("[data-model]")).toHaveAttribute("data-model", "inline");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("marcador longo quebra linha em vez de estourar o item", () => {
    render(<FeaturedNumbers {...base} items={[{ value: "[Preencher: número de voluntários]", caption: "x" }]} />);
    expect(screen.getByText("[Preencher: número de voluntários]").className).toContain("overflow-wrap:anywhere");
  });

  it("[US06-2] divisória entre os números, e não antes do primeiro", () => {
    render(<FeaturedNumbers {...base} />);
    const [first, second, third] = screen.getAllByRole("listitem");
    expect(first.className).not.toMatch(/border-l/);
    expect(second).toHaveClass("sm:border-l");
    expect(third).toHaveClass("sm:border-l");
  });

  it("[US06-3] o valor sai exatamente como digitado, na cor principal", () => {
    render(<FeaturedNumbers {...base} valueColor="#ff0000" />);
    expect(screen.getByText("+162%")).toHaveStyle({ color: "#ff0000" });
    expect(screen.getByText("+162%")).toHaveClass("hw-text-display");
    expect(screen.getByText("+162%").style.fontSize).toBe("");
    expect(base.valueColor).toBe("hsl(var(--primary))");
  });

  it("[US02] valueSize title_large (e o legado title) usa a classe do tema, sem fontSize inline", () => {
    for (const size of ["title_large", "title"] as const) {
      const { unmount } = render(<FeaturedNumbers {...base} valueSize={size} />);
      expect(screen.getByText("60")).toHaveClass("hw-text-title-large");
      expect(screen.getByText("60").style.fontSize).toBe("");
      unmount();
    }
  });

  it("[US06-4] no celular são 2 por linha, com as divisórias recomeçando a cada linha", () => {
    const four = [...base.items, { value: "4", caption: "x" }];
    render(<FeaturedNumbers {...base} columns={4} items={four} />);
    const list = screen.getByRole("list");
    expect(list.style.getPropertyValue("--hw-cols-m")).toBe("2");
    expect(list.style.getPropertyValue("--hw-cols")).toBe("4");
    const items = screen.getAllByRole("listitem");
    expect(items[2].className).not.toMatch(/max-sm:border-l/); // primeiro da 2ª linha no celular
    expect(items[1]).toHaveClass("max-sm:border-l");
  });

  it("o modelo Em caixa tem fundo suave (cor principal a 10%) e o sobretítulo sai em caixa alta", () => {
    render(<FeaturedNumbers {...base} model="boxed" accentColor="#ff0000" />);
    expect(screen.getAllByRole("listitem")[0]).toHaveStyle({ backgroundColor: "rgba(255, 0, 0, 0.1)" });
    expect(screen.getByText("NPS ACIMA DE")).toBeInTheDocument();
  });
});
