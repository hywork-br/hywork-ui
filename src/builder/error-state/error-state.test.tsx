import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { ErrorState } from "./index";

describe("ErrorState do portal", () => {
  it("é anunciado como alerta, com título cinza e apoio", () => {
    render(<ErrorState title="Erro ao carregar dados" description="Tente novamente em instantes." />);
    const alerta = screen.getByRole("alert");
    expect(alerta).toHaveClass("p-16", "text-center");
    expect(screen.getByText("Erro ao carregar dados")).toHaveClass("text-sm", "font-semibold", "text-gray-700");
    expect(screen.getByText("Tente novamente em instantes.")).toHaveClass("mt-1", "text-xs");
  });

  it("o ícone vai num quadrado rosa de 56px", () => {
    render(<ErrorState title="Erro" icon={<svg data-testid="icone" />} />);
    expect(screen.getByTestId("icone").parentElement).toHaveClass(
      "h-14", "w-14", "rounded-2xl", "border-red-100/40", "bg-red-50/60", "text-red-400",
    );
  });

  it("a ação aparece e recebe a medida da amostra", () => {
    render(<ErrorState title="Erro" action={<button>Tentar novamente</button>} />);
    const botao = screen.getByRole("button", { name: "Tentar novamente" });
    expect(botao.parentElement).toHaveClass("[&_button]:h-9", "[&_button]:rounded-xl", "[&_button]:text-xs");
  });
});
