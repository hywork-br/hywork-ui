import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { BlockHeader } from "./index";

describe("BlockHeader", () => {
  it("mostra título de 20, linha de apoio e link com seta na cor do cliente", () => {
    render(<BlockHeader title="Minhas pendências" description="3 itens, 1 atrasado" actionLabel="Ver todas" href="/pendencias" />);
    expect(screen.getByRole("heading", { level: 2, name: "Minhas pendências" }).className).toContain("text-xl");
    expect(screen.getByText("3 itens, 1 atrasado")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "Ver todas" });
    expect(link).toHaveAttribute("href", "/pendencias");
    expect(link.className).toContain("text-primary-ink");
    expect(link.className).toContain("min-h-11");
    expect(link.querySelector("svg")).not.toBeNull();
  });

  it("sem href, o link é um botão", () => {
    const onAction = vi.fn();
    render(<BlockHeader title="T" actionLabel="Ver todas" onAction={onAction} />);
    fireEvent.click(screen.getByRole("button", { name: "Ver todas" }));
    expect(onAction).toHaveBeenCalled();
  });

  it("sem actionLabel não há link; cor e tamanho do título vêm do administrador", () => {
    render(<BlockHeader title="T" styles={{ title: { color: "rgb(1, 2, 3)", fontSize: 28 } }} />);
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByRole("heading")).toHaveStyle({ color: "rgb(1, 2, 3)", fontSize: "28px" });
  });

  it("link em outra aba leva rel seguro", () => {
    render(<BlockHeader title="T" actionLabel="Ver todas" href="/noticias" target="_blank" />);
    const link = screen.getByRole("link", { name: "Ver todas" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});

describe("BlockHeader variant=element", () => {
  it("o título é h3 de 18 / 600, e o do portal segue h2", () => {
    const { rerender } = render(<BlockHeader variant="element" title="Aniversariantes" />);
    expect(screen.getByRole("heading", { level: 3, name: "Aniversariantes" })).toHaveStyle({ fontSize: "18px", fontWeight: "600" });
    rerender(<BlockHeader title="Aniversariantes" />);
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
  });
});
