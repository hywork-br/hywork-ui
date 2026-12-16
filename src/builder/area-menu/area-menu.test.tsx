import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { AreaMenu, AreaMenuGroup, AreaMenuItem } from "./index";

const menu = (onSelect = () => undefined) => (
  <AreaMenu aria-label="Seções do perfil">
    <AreaMenuItem icon={<svg data-testid="icone" />} active>
      Sobre
    </AreaMenuItem>
    <AreaMenuItem onClick={onSelect}>Mural</AreaMenuItem>
    <AreaMenuGroup title="Segurança">
      <AreaMenuItem>Senha e acesso</AreaMenuItem>
    </AreaMenuGroup>
  </AreaMenu>
);

describe("AreaMenu do portal", () => {
  it("é uma navegação nomeada, com o grupo e o título dele", () => {
    render(menu());
    expect(screen.getByRole("navigation", { name: "Seções do perfil" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Segurança" })).toBeInTheDocument();
    expect(screen.getByText("Segurança")).toHaveClass("text-[11px]", "font-bold", "uppercase", "tracking-wide", "px-4", "mb-2");
  });

  it("o ativo usa o tom suave da cor do cliente e marca a página atual", () => {
    render(menu());
    const ativo = screen.getByRole("button", { name: "Sobre" });
    expect(ativo).toHaveAttribute("aria-current", "page");
    expect(ativo).toHaveClass("bg-primary-soft", "text-primary-soft-foreground");
    const inativo = screen.getByRole("button", { name: "Mural" });
    expect(inativo).not.toHaveAttribute("aria-current");
    expect(inativo).toHaveClass("text-slate-500");
  });

  it("segue a medida da amostra", () => {
    render(menu());
    expect(screen.getByRole("button", { name: "Mural" })).toHaveClass(
      "flex", "min-h-11", "w-full", "items-center", "gap-3", "rounded-md", "py-2", "pl-4", "pr-3", "text-left", "text-sm", "font-semibold", "leading-tight",
    );
  });

  it("dispara o clique", async () => {
    const onSelect = vi.fn();
    render(menu(onSelect));
    await userEvent.click(screen.getByRole("button", { name: "Mural" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("vira link por asChild, com o ícone antes do texto", () => {
    render(
      <AreaMenu aria-label="Área">
        <AreaMenuItem asChild icon={<svg data-testid="i" />} active>
          <a href="/perfil">Sobre</a>
        </AreaMenuItem>
      </AreaMenu>,
    );
    const link = screen.getByRole("link", { name: "Sobre" });
    expect(link).toHaveAttribute("aria-current", "page");
    expect(link.firstElementChild).toBe(screen.getByTestId("i"));
  });
});
