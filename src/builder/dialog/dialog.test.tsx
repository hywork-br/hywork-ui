import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Dialog } from "../../core/dialog";
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogIcon, DialogTitle } from "./index";

const abrir = (compact?: boolean, className?: string) =>
  render(
    <Dialog open>
      <DialogContent compact={compact} className={className}>
        <DialogIcon>!</DialogIcon>
        <DialogHeader>
          <DialogTitle>Domínio não autorizado</DialogTitle>
          <DialogDescription>Tente outro login.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <button>Voltar</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>,
  );

describe("Dialog do portal", () => {
  it("forma padrão: esquerda, sem borda, com X, largura que a tela pode trocar", () => {
    abrir();
    const janela = screen.getByRole("dialog");
    expect(janela).toHaveClass("rounded-md", "sm:rounded-md", "border-0", "max-w-lg");
    expect(screen.getByText("Domínio não autorizado").parentElement).toHaveClass("text-left");
    expect(screen.getByRole("button", { name: "Fechar" })).toBeInTheDocument();
  });

  it("className de largura da tela vence a largura padrão (chamadas atuais não quebram)", () => {
    abrir(false, "max-w-2xl");
    expect(screen.getByRole("dialog")).toHaveClass("max-w-2xl");
    expect(screen.getByRole("dialog")).not.toHaveClass("max-w-lg");
  });

  it("forma compact: pequena, centralizada, sem X e botão de largura total", () => {
    abrir(true);
    const janela = screen.getByRole("dialog");
    expect(janela).toHaveClass("max-w-md");
    expect(screen.getByText("Domínio não autorizado").parentElement).toHaveClass("text-center");
    expect(screen.queryByRole("button", { name: "Fechar" })).toBeNull();
    expect(screen.getByRole("button", { name: "Voltar" }).parentElement).toHaveClass("[&>*]:w-full");
  });
});
