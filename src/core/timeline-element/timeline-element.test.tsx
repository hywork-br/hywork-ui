import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";

import { standardProps } from "../block-element/standard";
import { TimelineElement } from "./index";

const base = standardProps("TimelineElement");
const items = (model: string) => within(screen.getByRole("list")).getAllByRole("listitem");

describe("TimelineElement", () => {
  it("[US03-1] chega em Etapas numeradas com 3 itens", () => {
    render(<TimelineElement {...base} />);
    expect(document.querySelector("[data-model]")).toHaveAttribute("data-model", "numbered");
    expect(items("numbered")).toHaveLength(3);
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("[US03-2] trocar o modelo mantém os itens", () => {
    const { rerender } = render(<TimelineElement {...base} />);
    for (const model of ["milestones", "vertical", "icons"]) {
      rerender(<TimelineElement {...base} model={model} />);
      expect(screen.getAllByText(/O começo|Aprendendo o ofício|Nasce a empresa/)).toHaveLength(3);
    }
  });

  it("[US03-3] o quarto item recebe o número 4 e a linha liga o terceiro ao quarto", () => {
    const four = [...base.items, { title: "Quarto" }];
    const { container } = render(<TimelineElement {...base} items={four} />);
    expect(screen.getByText("4")).toBeInTheDocument();
    // uma linha (a do celular e a do desktop) em cada item, menos no último
    expect(container.querySelectorAll("li > span[aria-hidden]").length).toBe(3 * 2);
  });

  it("[US03-4] o item destacado tem fundo na cor do texto e letra branca", () => {
    render(<TimelineElement {...base} model="milestones" items={[{ marker: "2022", title: "Certificação", highlighted: true }]} />);
    expect(screen.getByRole("listitem")).toHaveAttribute("data-highlighted", "true");
    expect(screen.getByRole("listitem")).toHaveStyle({ color: "#FFFFFF" });
  });

  it("[US03-5] o período aparece centralizado antes do item", () => {
    render(<TimelineElement {...base} model="vertical" items={[{ title: "A", periodTitle: "As origens", periodRange: "Anos 60" }]} />);
    const period = screen.getByText("As origens").closest("li")!;
    expect(period).toHaveClass("text-center");
    expect(period.nextElementSibling).toHaveTextContent("A");
  });

  it("[US03-6] a numeração vem da ordem; `newest` inverte a lista e mantém os números", () => {
    render(<TimelineElement {...base} order="newest" />);
    expect(items("numbered")[0]).toHaveTextContent("3Nasce a empresa");
  });

  it("[US03-7] no celular, a lista é vertical (coluna que vira fileira só no md)", () => {
    render(<TimelineElement {...base} />);
    expect(screen.getByRole("list")).toHaveClass("flex-col", "md:flex-row");
  });

  it("[US03-8] sem itens, o editor vê a dica e o colaborador não vê nada", () => {
    const { container, rerender } = render(<TimelineElement {...base} items={[]} editing />);
    expect(screen.getByText("Adicione o primeiro item da linha do tempo.")).toBeInTheDocument();
    rerender(<TimelineElement {...base} items={[]} />);
    expect(container.querySelector("[data-element]")).toBeNull();
  });

  it("título do elemento é h3 de 18px, 600; ícones, datas e sobretítulo usam a cor principal", () => {
    render(<TimelineElement {...base} accentColor="#ff0000" title="Nossa história" model="milestones" items={[{ marker: "1992", title: "A", overtitle: "x" }]} />);
    const title = screen.getByRole("heading", { level: 3, name: "Nossa história" });
    expect(title).toHaveStyle({ fontSize: "18px", fontWeight: "600" });
    expect(screen.getByText("1992")).toHaveStyle({ color: "#ff0000" });
    expect(screen.getByText("X")).toHaveStyle({ color: "#ff0000" });
  });

  it("[US10] o card de dentro segue o canto do tema, 8px sem a variável", () => {
    const { container } = render(<TimelineElement {...base} />);
    expect(container.innerHTML).toContain("var(--hw-shape-radius, 8px)");
  });
});

describe("TimelineElement imagem do item (HCK-889 retorno 3.1)", () => {
  it("mostra a imagem em todos os modelos", () => {
    const withImage = [{ title: "O começo", image: "https://x.test/a.png" }];
    const { rerender } = render(<TimelineElement {...base} items={withImage} />);
    for (const model of ["numbered", "milestones", "vertical", "icons"]) {
      rerender(<TimelineElement {...base} model={model} items={withImage} />);
      expect(document.querySelectorAll("[data-item-image]")).toHaveLength(1);
    }
  });
});
