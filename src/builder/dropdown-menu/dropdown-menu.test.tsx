import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { DropdownMenu, DropdownMenuTrigger } from "../../core/dropdown-menu";
import { DropdownMenuContent, DropdownMenuItem } from "./index";

describe("DropdownMenu do portal", () => {
  it("painel de cantos 12 e itens em negrito com destaque na cor do cliente", () => {
    render(
      <DropdownMenu open>
        <DropdownMenuTrigger>Abrir</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Baixar</DropdownMenuItem>
          <DropdownMenuItem className="text-destructive focus:text-destructive">Excluir</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    expect(screen.getByRole("menu")).toHaveClass("w-56", "rounded-xl", "p-2");
    const baixar = screen.getByRole("menuitem", { name: "Baixar" });
    expect(baixar).toHaveClass("font-bold", "rounded-lg", "focus:bg-primary-soft");
    // O destrutivo continua vermelho.
    const excluir = screen.getByRole("menuitem", { name: "Excluir" });
    expect(excluir).toHaveClass("text-destructive", "focus:text-destructive");
    expect(excluir).not.toHaveClass("text-gray-700", "focus:text-primary-soft-foreground");
  });
});
