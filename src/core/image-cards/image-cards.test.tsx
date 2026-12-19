import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { standardProps } from "../block-element/standard";
import { ImageCards, validateImageCards } from "./index";

const base = standardProps("ImageCards");
const withImage = base.items.map((item: object) => ({ ...item, image: "/a.jpg" }));

describe("ImageCards", () => {
  it("[US11-1] chega em Imagem em cima com 3 cards", () => {
    render(<ImageCards {...base} />);
    expect(document.querySelector("[data-model]")).toHaveAttribute("data-model", "top");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("[US11-2] todas as imagens têm a mesma proporção e são cortadas pelo centro", () => {
    render(<ImageCards {...base} items={withImage} aspect="4:3" />);
    for (const img of screen.getAllByRole("img")) {
      expect(img).toHaveClass("object-cover", "object-center");
      expect(img.parentElement).toHaveClass("aspect-[4/3]");
    }
  });

  it("[US11-3] no modelo Texto sobre a imagem há camada escura e o texto é claro", () => {
    const { container } = render(<ImageCards {...base} items={withImage} model="overlay" />);
    expect(container.querySelector(".bg-gradient-to-t")).not.toBeNull();
    expect(screen.getByText("Primeiro card")).toHaveStyle({ color: "#FFFFFF" });
  });

  it("[US11-4] card sem imagem: o erro é 'Adicione uma imagem ao card.' e o editor o mostra", () => {
    expect(validateImageCards(base.items)).toBe("Adicione uma imagem ao card.");
    expect(validateImageCards(withImage)).toBeNull();
    render(<ImageCards {...base} editing />);
    expect(screen.getAllByText("Adicione uma imagem ao card.")).toHaveLength(3);
  });

  it("o link vira o card inteiro, ou um botão no rodapé", () => {
    const linked = [{ ...withImage[0], href: "https://x.test", linkLabel: "Ver" }];
    const { rerender } = render(<ImageCards items={linked} />);
    expect(screen.getByRole("link")).toHaveTextContent("Primeiro card");
    rerender(<ImageCards items={linked} linkMode="button" />);
    expect(screen.getByRole("link")).toHaveTextContent("Ver");
    expect(screen.getByRole("link")).not.toHaveTextContent("Primeiro card");
  });

  it("a etiqueta aparece sobre a imagem, em caixa alta", () => {
    render(<ImageCards items={[{ ...withImage[0], label: "novo" }]} />);
    expect(screen.getByText("NOVO")).toBeInTheDocument();
  });
});
