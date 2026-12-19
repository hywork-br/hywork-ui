import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { standardProps } from "../block-element/standard";
import { LogoGrid } from "./index";

const base = standardProps("LogoGrid");
const items = [
  { image: "/a.svg", name: "Marca A" },
  { image: "/b.svg", name: "Marca B", href: "https://x.test" },
];

describe("LogoGrid", () => {
  it("[US12-1] todos os logos têm a mesma altura, com a largura automática", () => {
    render(<LogoGrid {...base} items={items} logoHeight={72} />);
    for (const img of screen.getAllByRole("img")) {
      expect(img).toHaveStyle({ height: "72px" });
      expect(img).toHaveClass("w-auto", "object-contain");
    }
  });

  it("[US12-2] em cinza, o logo volta à cor ao passar o mouse; o original nunca fica cinza", () => {
    const { rerender } = render(<LogoGrid {...base} items={items} tone="gray" />);
    expect(screen.getAllByRole("listitem")[0].firstElementChild).toHaveClass("grayscale", "hover:grayscale-0");
    rerender(<LogoGrid {...base} items={items} />);
    expect(screen.getAllByRole("listitem")[0].firstElementChild).not.toHaveClass("grayscale");
  });

  it("[US12-3] 8 por linha no desktop e 3 no celular", () => {
    render(<LogoGrid {...base} items={items} columns={8} />);
    const list = screen.getByRole("list");
    expect(list.style.getPropertyValue("--hw-cols")).toBe("8");
    expect(list.style.getPropertyValue("--hw-cols-m")).toBe("3");
  });

  it("o nome vira o alt, e o logo com link é âncora com o nome para leitores de tela", () => {
    render(<LogoGrid {...base} items={items} />);
    expect(screen.getByAltText("Marca A")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Marca B" })).toHaveAttribute("href", "https://x.test");
  });

  it("o fundo Card põe cada logo num card branco", () => {
    render(<LogoGrid {...base} items={items} background="card" />);
    expect(screen.getAllByRole("listitem")[0].firstElementChild).toHaveStyle({ backgroundColor: "#FFFFFF" });
    // Canto 8 que segue o tema (HCK-898): o portal e o editor definem `--hw-shape-radius`.
    expect((screen.getAllByRole("listitem")[0].firstElementChild as HTMLElement).style.borderRadius).toBe("var(--hw-shape-radius, 8px)");
  });

  it("sem logos, o colaborador não vê nada e o editor vê a dica", () => {
    const { container, rerender } = render(<LogoGrid {...base} />);
    expect(container.querySelector("[data-element]")).toBeNull();
    rerender(<LogoGrid {...base} editing />);
    expect(screen.getByText("Adicione o primeiro logo.")).toBeInTheDocument();
  });
});
