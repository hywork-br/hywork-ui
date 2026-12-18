import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { SearchInput } from "./index";

describe("SearchInput do portal", () => {
  it("é uma pílula de 40px com borda cinza e lupa", () => {
    render(<SearchInput value="" onChange={() => undefined} placeholder="Buscar documento" />);
    const campo = screen.getByRole("searchbox", { name: "Buscar documento" });
    expect(campo).toHaveClass("h-10", "rounded-full", "border-slate-200", "pl-9", "text-sm");
  });

  it("devolve o texto digitado", async () => {
    const onChange = vi.fn();
    render(<SearchInput value="" onChange={onChange} />);
    await userEvent.type(screen.getByRole("searchbox"), "a");
    expect(onChange).toHaveBeenCalledWith("a");
  });

  it("limpa pelo botão, que só existe com texto", async () => {
    const onChange = vi.fn();
    const { rerender } = render(<SearchInput value="" onChange={onChange} />);
    expect(screen.queryByRole("button", { name: "Limpar busca" })).not.toBeInTheDocument();
    rerender(<SearchInput value="férias" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Limpar busca" }));
    expect(onChange).toHaveBeenCalledWith("");
  });
});
