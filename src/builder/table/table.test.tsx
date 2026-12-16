import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";

import { Table, TableBody, TableCell, TableHead, TableHeader, TablePersonCell, TableRow } from "./index";

const tabela = (
  <Table aria-label="Documentos">
    <TableHeader>
      <TableRow>
        <TableHead>Data</TableHead>
        <TableHead>Responsável</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>12/12/2026</TableCell>
        <TablePersonCell name="Ana Ribeiro" description="Designer" />
      </TableRow>
      <TableRow>
        <TableCell>13/12/2026</TableCell>
        <TablePersonCell name="Bruno Lima" imageUrl="/bruno.png" />
      </TableRow>
    </TableBody>
  </Table>
);

describe("Table do portal", () => {
  it("mantém a semântica de tabela", () => {
    render(tabela);
    expect(screen.getByRole("table", { name: "Documentos" })).toBeInTheDocument();
    expect(screen.getAllByRole("columnheader")).toHaveLength(2);
    expect(screen.getAllByRole("row")).toHaveLength(3);
    expect(screen.getAllByRole("cell")).toHaveLength(4);
  });

  it("desenha a caixa, o cabeçalho e as linhas da amostra", () => {
    const { container } = render(tabela);
    expect(container.firstElementChild).toHaveClass("rounded-lg", "border", "border-slate-100", "bg-white", "overflow-x-auto");
    expect(container.querySelector("thead")).toHaveClass("bg-slate-50");
    expect(container.querySelector("tbody")).toHaveClass("divide-slate-100");
    expect(screen.getByRole("columnheader", { name: "Data" })).toHaveClass("px-4", "py-4", "text-xs", "font-semibold", "text-slate-500");
    expect(screen.getByRole("cell", { name: "12/12/2026" })).toHaveClass("px-4", "py-4", "text-sm");
  });

  it("não lista por padrão, mas lista quando pedido", () => {
    const { container, rerender } = render(tabela);
    expect(container.querySelector("tbody tr")).not.toHaveClass("even:bg-hw-table-stripe");
    rerender(React.cloneElement(tabela, { striped: true }));
    expect(container.querySelector("tbody tr")).toHaveClass("even:bg-hw-table-stripe");
  });

  it("a célula de pessoa mostra nome, apoio e iniciais sem foto", () => {
    render(tabela);
    const celula = screen.getByRole("cell", { name: /Ana Ribeiro/ });
    expect(within(celula).getByText("Designer")).toBeInTheDocument();
    expect(within(celula).getByText("AR")).toBeInTheDocument();
  });
});
