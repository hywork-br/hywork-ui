import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { FilterBar } from "./index";

const opcoes = [
  { value: "todos", label: "Todos os documentos" },
  { value: "politica", label: "Política" },
];

function Tela({ onClear = () => undefined, valor = "todos", busca = "" }) {
  return (
    <FilterBar onClear={onClear}>
      <FilterBar.Search value={busca} onChange={() => undefined} placeholder="Buscar documento" />
      <FilterBar.Select label="Nome do documento" value={valor} onChange={() => undefined} options={opcoes} />
    </FilterBar>
  );
}

describe("FilterBar do portal", () => {
  it("é a caixa cinza com grade e o nome em cima do campo", () => {
    render(<Tela />);
    const regiao = screen.getByRole("search");
    expect(regiao).toHaveClass("rounded-lg", "border", "border-slate-100", "bg-slate-50", "p-4");
    expect(regiao.firstElementChild).toHaveClass("grid", "gap-4", "lg:grid-cols-2", "xl:grid-cols-4");
    expect(screen.getByText("Nome do documento")).toHaveClass("text-xs", "font-semibold", "text-slate-500");
  });

  it("o nome é o rótulo do campo e o valor escolhido aparece nele", () => {
    render(<Tela />);
    const campo = screen.getByRole("combobox", { name: "Nome do documento" });
    expect(campo).toHaveClass("h-10", "rounded-md", "border-slate-200", "bg-white", "text-sm", "font-medium", "text-slate-700");
    expect(campo).toHaveTextContent("Todos os documentos");
  });

  it("a busca também mostra o nome em cima do campo", () => {
    render(<Tela />);
    expect(screen.getByText("Buscar")).toHaveClass("text-xs", "font-semibold", "text-slate-500");
    expect(screen.getByRole("searchbox", { name: "Buscar" })).toBeInTheDocument();
    render(
      <FilterBar onClear={() => undefined}>
        <FilterBar.Search value="" onChange={() => undefined} aria-label="Buscar pessoa" />
      </FilterBar>,
    );
    expect(screen.getByText("Buscar pessoa")).toBeInTheDocument();
  });

  it("só oferece limpar com filtro ativo", async () => {
    const onClear = vi.fn();
    const { rerender } = render(<Tela onClear={onClear} />);
    expect(screen.queryByRole("button", { name: "Limpar" })).not.toBeInTheDocument();
    rerender(<Tela onClear={onClear} valor="politica" />);
    await userEvent.click(await screen.findByRole("button", { name: "Limpar" }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it("busca com texto conta como filtro", async () => {
    render(<Tela busca="férias" />);
    expect(await screen.findByRole("button", { name: "Limpar" })).toBeInTheDocument();
  });

  it("parte solta, fora da barra, avisa", () => {
    const erro = vi.spyOn(console, "error").mockImplementation(() => undefined);
    expect(() => render(<FilterBar.Search value="" onChange={() => undefined} />)).toThrow(/precisa estar dentro/);
    erro.mockRestore();
  });
});
