import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import axe from "axe-core";

import { InteractionCard } from "./index";

describe("InteractionCard", () => {
  it("mostra tipo, selos, título, conteúdo, botões e rodapé", async () => {
    const { container } = render(
      <InteractionCard
        aria-label="Enquete do mês"
        label="Enquete"
        badges={<span>Vale 10 pontos</span>}
        title="Qual horário?"
        description="Escolha uma opção."
        actions={<button>Votar</button>}
        footer="Encerra em 08/01"
        footerAside="74 votos"
      >
        <p>opções</p>
      </InteractionCard>,
    );
    expect(screen.getByRole("region", { name: "Enquete do mês" })).toHaveTextContent(
      "EnqueteVale 10 pontosQual horário?Escolha uma opção.opçõesVotarEncerra em 08/0174 votos",
    );
    expect(container.querySelector("[data-part=footer]")).toHaveClass("border-t");
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  });

  it("sem rodapé não sobra o filete, e sem capa não há bloco de cor", () => {
    const { container } = render(<InteractionCard title="Só título" />);
    expect(container.querySelector("[data-part=footer]")).toBeNull();
    expect(container.querySelector("[data-part=cover]")).toBeNull();
  });

  it("capa sem imagem usa a cor do cliente com o ícone; com imagem, a foto", () => {
    const { container, rerender } = render(<InteractionCard title="Quiz" cover={{ icon: <svg data-testid="icone" /> }} />);
    expect(container.querySelector("[data-part=cover]")).toHaveClass("bg-primary");
    expect(screen.getByTestId("icone")).toBeInTheDocument();
    rerender(<InteractionCard title="Quiz" cover={{ imageUrl: "/capa.png", icon: <svg data-testid="icone" /> }} />);
    expect(container.querySelector("img")).toHaveAttribute("src", "/capa.png");
    expect(screen.queryByTestId("icone")).toBeNull();
  });

  it("o título recebe id e foco de quem usa", () => {
    const ref = React.createRef<HTMLHeadingElement>();
    render(<InteractionCard title="Pergunta 2" titleAs="h2" titleProps={{ id: "q2", tabIndex: -1, ref }} />);
    ref.current?.focus();
    expect(screen.getByRole("heading", { level: 2, name: "Pergunta 2" })).toHaveFocus();
    expect(ref.current).toHaveAttribute("id", "q2");
  });
});
