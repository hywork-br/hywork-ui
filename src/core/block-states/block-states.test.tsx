import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { BlockEmpty, BlockError, BlockLoading } from "./index";

describe("estados dos elementos do construtor", () => {
  it("Sem itens: ícone, texto padrão de 14px e texto trocável", () => {
    const { rerender } = render(<BlockEmpty icon={<svg data-testid="i" />} />);
    expect(screen.getByText("Nenhum item para mostrar agora.")).toHaveStyle({ fontSize: "14px" });
    expect(screen.getByTestId("i")).toBeInTheDocument();
    rerender(<BlockEmpty icon={<svg />} message="Nenhum aniversariante este mês." />);
    expect(screen.getByText("Nenhum aniversariante este mês.")).toBeInTheDocument();
  });

  it("Erro: texto padrão de 14px, sem botão", () => {
    render(<BlockError />);
    expect(screen.getByRole("alert")).toHaveTextContent("Não foi possível carregar. Tente atualizar a página.");
    expect(screen.getByRole("alert")).toHaveStyle({ fontSize: "14px" });
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("Sem itens e Erro: peso normal (400), não negrito", () => {
    render(<><BlockEmpty icon={<svg />} message="vazio" /><BlockError message="erro" /></>);
    expect(screen.getByText("vazio")).toHaveStyle({ fontWeight: "400" });
    expect(screen.getByRole("alert")).toHaveStyle({ fontWeight: "400" });
  });

  it("Carregando: desenha `count` blocos no formato de cada variante", () => {
    const { rerender } = render(<BlockLoading variant="cards" count={4} />);
    expect(screen.getByRole("status").children).toHaveLength(4);
    rerender(<BlockLoading variant="carousel" count={2} />);
    expect(screen.getByRole("status").children).toHaveLength(2);
    rerender(<BlockLoading />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status").children).toHaveLength(3);
  });
});
