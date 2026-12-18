import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { standardProps } from "../block-element/standard";
import { IconCards } from "./index";

const base = standardProps("IconCards");

describe("IconCards", () => {
  it("[US04-1] chega no modelo Ícone ao lado, 3 cards, sem sombra", () => {
    render(<IconCards {...base} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(document.querySelector("[data-model]")).toHaveAttribute("data-model", "side");
    expect(screen.getByText("Marca").parentElement!.parentElement).toHaveStyle({ boxShadow: "none" });
  });

  it("[US04-2] última linha centralizada liga o justify-center; desligada, não", () => {
    const { rerender } = render(<IconCards {...base} centerLastRow />);
    expect(screen.getByRole("list")).toHaveClass("justify-center");
    rerender(<IconCards {...base} />);
    expect(screen.getByRole("list")).toHaveClass("justify-start");
    expect(screen.getByRole("list").style.getPropertyValue("--hw-cols")).toBe("3");
  });

  it("[US04-3] com link, o card inteiro é a âncora", () => {
    render(<IconCards items={[{ title: "A", text: "texto", href: "https://x.test" }]} />);
    expect(screen.getByRole("link")).toHaveTextContent("Atexto");
  });

  it("[US04-4] sem ícone, o card não reserva espaço para ele", () => {
    const { container } = render(<IconCards items={[{ title: "Sem ícone" }]} />);
    expect(container.querySelector("[data-icon]")).toBeNull();
  });

  it("[US04-5] o círculo claro e o ícone seguem a cor principal", () => {
    const { container } = render(<IconCards accentColor="#ff0000" items={[{ title: "A", icon: "star", iconBackground: "light" }]} />);
    expect(container.querySelector("[data-icon]")).toHaveStyle({ color: "#ff0000", backgroundColor: "rgba(255, 0, 0, 0.1)" });
  });

  it("no celular o modelo Ícone em cima fica em 2 por linha; os outros, em 1", () => {
    const { rerender } = render(<IconCards {...base} model="top" />);
    expect(screen.getAllByRole("listitem")[0].className).toContain("w-[calc((100%_-_var(--hw-gap))_/_2)]");
    rerender(<IconCards {...base} />);
    expect(screen.getAllByRole("listitem")[0]).toHaveClass("w-full");
  });

  it("o modelo Módulos tem sobretítulo em caixa alta e borda entre os cards", () => {
    render(<IconCards model="modules" items={[{ overtitle: "módulo 01", title: "A", icon: "star" }]} />);
    expect(screen.getByText("MÓDULO 01")).toBeInTheDocument();
    expect(screen.getByText("A").parentElement!.parentElement).toHaveStyle({ borderWidth: "1px" });
  });
});
