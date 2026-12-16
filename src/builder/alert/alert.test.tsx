import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Alert, AlertTitle } from "./index";

describe("Alert do portal", () => {
  it.each([
    ["destructive", "bg-red-50", "border-red-200"],
    ["warning", "bg-yellow-50", "border-yellow-200"],
    ["success", "bg-emerald-50", "border-emerald-200"],
    ["info", "bg-blue-50", "border-blue-200"],
  ] as const)("tom %s: caixa clara", (variant, fundo, borda) => {
    render(<Alert variant={variant}><AlertTitle>Aviso</AlertTitle></Alert>);
    const aviso = screen.getByRole("alert");
    expect(aviso).toHaveClass("rounded-lg", fundo, borda);
    // O tom do core não sobra por baixo.
    expect(aviso.className).not.toMatch(/\/10|\/50/);
  });

  it("mantém a ação à direita, como no core", () => {
    render(<Alert variant="destructive" action={<button>Tentar de novo</button>}>Falhou</Alert>);
    expect(screen.getByRole("alert")).toHaveClass("flex", "items-center");
    expect(screen.getByRole("button", { name: "Tentar de novo" })).toBeInTheDocument();
  });
});
