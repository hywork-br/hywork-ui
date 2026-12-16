import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { RowActions } from "./index";

describe("RowActions do portal", () => {
  it("gatilho redondo com nome acessível; abre o menu e dispara a ação", async () => {
    const user = userEvent.setup();
    const excluir = vi.fn();
    render(<RowActions actions={[{ label: "Editar", onSelect: () => {} }, { label: "Excluir", onSelect: excluir, destructive: true }]} />);
    const gatilho = screen.getByRole("button", { name: "Ações do item" });
    expect(gatilho).toHaveClass("rounded-full", "h-8", "w-8");
    await user.click(gatilho);
    const item = await screen.findByRole("menuitem", { name: "Excluir" });
    expect(item).toHaveClass("text-destructive");
    expect(screen.getByRole("menu")).toHaveClass("rounded-xl");
    await user.click(item);
    expect(excluir).toHaveBeenCalled();
  });
});
