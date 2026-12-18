import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { RowList, RowListItem } from "./index";

describe("RowList do portal", () => {
  it("é uma lista com filete entre as linhas", () => {
    render(
      <RowList aria-label="Documentos">
        <RowListItem title="Política de férias" description="Publicado em 10/12/2026" badge={<span>v2</span>} actions={<button>Abrir</button>} />
        <RowListItem title="Código de conduta" />
      </RowList>,
    );
    expect(screen.getByRole("list", { name: "Documentos" })).toHaveClass("divide-y");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("título, apoio, selo e ação aparecem; sem ação não sobra espaço", () => {
    const { container } = render(
      <RowList>
        <RowListItem title="Política de férias" description="Publicado em 10/12/2026" badge={<span>v2</span>} actions={<button>Abrir</button>} />
        <RowListItem title="Código de conduta" />
      </RowList>,
    );
    expect(screen.getByText("Política de férias")).toHaveClass("text-sm", "font-bold", "text-slate-900");
    expect(screen.getByText("Publicado em 10/12/2026")).toHaveClass("text-xs", "font-medium", "text-slate-500");
    expect(screen.getByText("v2")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Abrir" })).toBeInTheDocument();
    expect(container.querySelectorAll("li")[1]!.querySelectorAll("p, button")).toHaveLength(0);
  });

  it("a ação desce no celular e fica ao lado a partir de sm", () => {
    render(
      <RowList>
        <RowListItem title="A" actions={<button>Abrir</button>} />
      </RowList>,
    );
    expect(screen.getByRole("listitem")).toHaveClass("flex-col", "py-4", "sm:flex-row", "sm:items-center", "sm:justify-between");
  });

  it("com ícone e tipo, separa os itens da lista; o título pode quebrar", () => {
    render(
      <RowList>
        <RowListItem icon={<svg data-testid="icone" />} iconTone="informative" eyebrow="Enquete" wrapTitle title="Você usa o estacionamento da sede?" />
        <RowListItem title="Sem ícone" />
      </RowList>,
    );
    expect(screen.getByTestId("icone").parentElement).toHaveClass("h-8", "w-8", "text-hw-status-info");
    expect(screen.getByText("Enquete")).toBeInTheDocument();
    expect(screen.getByText("Você usa o estacionamento da sede?")).not.toHaveClass("truncate");
    expect(screen.getByText("Sem ícone")).toHaveClass("truncate");
  });
});
