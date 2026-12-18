import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { standardProps } from "../block-element/standard";
import { BadgeGroup } from "./index";

describe("BadgeGroup", () => {
  it("chega Suave e arredondado, com texto de 12px e peso 500", () => {
    render(<BadgeGroup {...standardProps("BadgeGroup")} />);
    const badge = screen.getByText("Qualidade");
    expect(badge).toHaveAttribute("data-variant", "soft");
    expect(badge).toHaveStyle({ fontSize: "12px", fontWeight: "500", borderRadius: "9999px" });
  });

  it("[US05-3] quebra de linha, sem cortar texto", () => {
    const { container } = render(<BadgeGroup items={Array.from({ length: 6 }, (_, i) => ({ text: `Selo ${i}` }))} />);
    expect(container.firstElementChild).toHaveClass("flex-wrap");
    expect(container.firstElementChild?.children).toHaveLength(6);
  });

  it("[US05-4] selo com link abre o link; sem link não é âncora", () => {
    render(<BadgeGroup items={[{ text: "Com", href: "https://x.test", target: "_blank" }, { text: "Sem" }]} />);
    expect(screen.getByRole("link", { name: "Com" })).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("[US05-5] o fundo Suave segue a cor principal (10%)", () => {
    render(<BadgeGroup items={[{ text: "A" }]} accentColor="#ff0000" />);
    expect(screen.getByText("A")).toHaveStyle({ backgroundColor: "rgba(255, 0, 0, 0.1)" });
  });

  it("sem selos, não desenha nada", () => {
    const { container } = render(<BadgeGroup items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
