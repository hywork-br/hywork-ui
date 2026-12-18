import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Button, buttonVariants } from "./index";

describe("Button do portal", () => {
  it("é o botão de ação principal: cantos arredondados, cor da marca", () => {
    render(<Button>Novo documento</Button>);
    expect(screen.getByRole("button")).toHaveClass("h-10", "rounded-lg", "bg-primary", "text-primary-foreground");
  });

  it("o contorno vai em negrito", () => {
    render(<Button variant="outline">Baixar</Button>);
    expect(screen.getByRole("button")).toHaveClass("rounded-lg", "font-semibold", "border-gray-200", "bg-background");
  });

  it("o botão de ícone tem 32px e raio md", () => {
    render(<Button variant="ghost" size="icon" aria-label="Fechar" />);
    const botao = screen.getByRole("button", { name: "Fechar" });
    expect(botao).toHaveClass("h-8", "w-8", "rounded");
    expect(botao).not.toHaveClass("h-10", "w-10", "rounded-lg", "rounded-md");
  });

  it("o link segue o core, na cor da marca", () => {
    render(<Button variant="link">Ver todos</Button>);
    expect(screen.getByRole("button")).toHaveClass("text-primary-ink", "hover:underline");
  });

  it("o destrutivo mantém a cor do core, com o raio do portal", () => {
    render(<Button variant="destructive">Excluir</Button>);
    expect(screen.getByRole("button")).toHaveClass("bg-destructive", "rounded-lg");
  });

  it("asChild e className continuam valendo", () => {
    render(
      <Button asChild className="w-full">
        <a href="/x">Ir</a>
      </Button>,
    );
    expect(screen.getByRole("link")).toHaveClass("w-full", "rounded-lg");
  });

  it("buttonVariants dá as mesmas classes, para links estilizados", () => {
    expect(buttonVariants({ variant: "outline" })).toContain("rounded-lg");
    expect(buttonVariants({ variant: "ghost", size: "icon" })).toContain("h-8");
    expect(buttonVariants()).toContain("bg-primary");
  });
});
