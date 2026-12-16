import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./index";

const abas = (
  <Tabs defaultValue="tudo">
    <TabsList aria-label="Tipo de resultado">
      <TabsTrigger value="tudo">Tudo</TabsTrigger>
      <TabsTrigger value="pessoas">Pessoas</TabsTrigger>
    </TabsList>
    <TabsContent value="tudo">Todos os resultados</TabsContent>
    <TabsContent value="pessoas">Só pessoas</TabsContent>
  </Tabs>
);

describe("Tabs do portal", () => {
  it("troca de aba pelo clique, como no core", async () => {
    render(abas);
    expect(screen.getByRole("tab", { name: "Tudo" })).toHaveAttribute("aria-selected", "true");
    await userEvent.click(screen.getByRole("tab", { name: "Pessoas" }));
    expect(screen.getByRole("tab", { name: "Pessoas" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Só pessoas")).toBeInTheDocument();
  });

  it("são pílulas soltas: borda cinza e, na ativa, a cor do cliente", () => {
    render(abas);
    expect(screen.getByRole("tab", { name: "Pessoas" })).toHaveClass(
      "rounded-full", "border", "border-gray-200", "px-5", "py-2", "text-sm", "font-semibold", "text-gray-600", "hover:border-gray-400", "hover:text-gray-800",
    );
    expect(screen.getByRole("tab", { name: "Tudo" })).toHaveClass(
      "data-[state=active]:bg-primary", "data-[state=active]:text-primary-foreground", "data-[state=active]:border-primary",
    );
  });

  it("não mantém o sublinhado nem a altura de 48px do core", () => {
    render(abas);
    const aba = screen.getByRole("tab", { name: "Tudo" });
    expect(aba).not.toHaveClass("border-b-2", "h-12", "rounded-none", "-mb-px");
    expect(screen.getByRole("tablist")).not.toHaveClass("h-12", "grid");
  });

  it("no celular rola na horizontal sem quebrar nem cortar o texto", () => {
    render(abas);
    expect(screen.getByRole("tablist")).toHaveClass("flex", "flex-nowrap", "sm:flex-wrap", "data-[orientation=horizontal]:overflow-x-auto");
    expect(screen.getByRole("tab", { name: "Tudo" })).toHaveClass("shrink-0", "whitespace-nowrap");
  });

  it("na vertical é a linha do core, sem a borda nem o preenchimento da pílula", () => {
    render(
      <Tabs defaultValue="a" orientation="vertical">
        <TabsList><TabsTrigger value="a">Perfil</TabsTrigger></TabsList>
      </Tabs>,
    );
    expect(screen.getByRole("tab", { name: "Perfil" })).toHaveClass(
      "data-[orientation=vertical]:border-0", "data-[orientation=vertical]:rounded-sm",
      "data-[state=active]:data-[orientation=vertical]:bg-primary-soft",
    );
  });
});
