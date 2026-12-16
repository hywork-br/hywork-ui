import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ListPagination } from "./index";

const base = { perPage: 20, total: 143, onPageChange: () => undefined };

describe("ListPagination do portal", () => {
  it("mostra o intervalo e a página atual", () => {
    render(<ListPagination {...base} page={2} itemLabel="registros" />);
    expect(screen.getByText("21–40 de 143 registros")).toBeInTheDocument();
    expect(screen.getByText("2 / 8")).toHaveClass("rounded-md", "bg-slate-50", "px-3", "py-1", "text-xs", "font-bold", "text-slate-700");
  });

  it("limita o intervalo ao total na última página", () => {
    render(<ListPagination {...base} page={8} />);
    expect(screen.getByText("141–143 de 143 itens")).toBeInTheDocument();
  });

  it("os botões têm texto e a barra segue a amostra", () => {
    const { container } = render(<ListPagination {...base} page={1} />);
    expect(container.firstElementChild).toHaveClass("border-t", "border-slate-100", "px-5", "py-4", "sm:flex-row", "sm:justify-between");
    expect(screen.getByRole("button", { name: "Anterior" })).toHaveClass("h-8", "rounded-md", "px-3", "text-xs", "border-gray-200");
    expect(screen.getByRole("button", { name: "Próxima" })).toBeEnabled();
  });

  it("desabilita Anterior na primeira e Próxima na última", () => {
    const { rerender } = render(<ListPagination {...base} page={1} />);
    expect(screen.getByRole("button", { name: "Anterior" })).toBeDisabled();
    rerender(<ListPagination {...base} page={8} />);
    expect(screen.getByRole("button", { name: "Próxima" })).toBeDisabled();
  });

  it("troca de página", async () => {
    const onPageChange = vi.fn();
    render(<ListPagination {...base} page={3} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Próxima" }));
    await userEvent.click(screen.getByRole("button", { name: "Anterior" }));
    expect(onPageChange).toHaveBeenNthCalledWith(1, 4);
    expect(onPageChange).toHaveBeenNthCalledWith(2, 2);
  });

  it("não mostra botões com uma página só, nem renderiza sem resultados", () => {
    const { container, rerender } = render(<ListPagination {...base} total={12} page={1} />);
    expect(screen.queryByRole("button", { name: "Próxima" })).not.toBeInTheDocument();
    rerender(<ListPagination {...base} total={0} page={1} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("na forma sequencial mostra a página e usa hasNext", () => {
    render(<ListPagination page={3} perPage={undefined} total={undefined} hasNext onPageChange={() => undefined} />);
    expect(screen.getByText("Página 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Próxima" })).toBeEnabled();
    expect(screen.queryByText(/ \/ /)).not.toBeInTheDocument();
  });
});
