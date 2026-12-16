import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { EmptyState } from "./index";

describe("EmptyState do portal", () => {
  it("é a caixa com borda da amostra", () => {
    const { container } = render(<EmptyState title="Nenhum álbum encontrado" />);
    expect(container.firstElementChild).toHaveClass(
      "min-h-[190px]", "rounded-2xl", "border", "border-slate-200", "bg-white", "px-6", "py-10", "text-center",
    );
    expect(screen.getByText("Nenhum álbum encontrado")).toHaveClass("text-sm", "font-bold", "text-slate-800");
  });

  it("mostra ícone apagado num círculo, apoio e ação quando vêm", () => {
    render(
      <EmptyState
        title="Nenhum álbum encontrado"
        description="Nenhum álbum disponível para visualização."
        icon={<svg data-testid="icone" />}
        action={<button>Criar álbum</button>}
      />,
    );
    expect(screen.getByTestId("icone").parentElement).toHaveClass("h-11", "w-11", "rounded-full", "bg-slate-50", "text-slate-300");
    expect(screen.getByText("Nenhum álbum disponível para visualização.")).toHaveClass("text-xs", "font-medium", "text-slate-400");
    expect(screen.getByRole("button", { name: "Criar álbum" })).toBeInTheDocument();
  });

  it("sem ícone, o título não ganha margem de cima", () => {
    render(<EmptyState title="Nada aqui" />);
    expect(screen.getByText("Nada aqui")).not.toHaveClass("mt-4");
  });
});
