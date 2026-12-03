import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { SelectAllRow } from "./index";

const ids = ["a", "b", "c"];

describe("SelectAllRow", () => {
  it("não renderiza sem ids", () => {
    const { container } = render(<SelectAllRow ids={[]} selected={[]} onChange={vi.fn()} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("estados: desmarcado, misto e marcado", () => {
    const { rerender } = render(<SelectAllRow ids={ids} selected={[]} onChange={vi.fn()} />);
    const box = () => screen.getByRole("checkbox", { name: "Selecionar tudo" });
    expect(box()).toHaveAttribute("aria-checked", "false");
    rerender(<SelectAllRow ids={ids} selected={new Set(["a"])} onChange={vi.fn()} />);
    expect(box()).toHaveAttribute("aria-checked", "mixed");
    rerender(<SelectAllRow ids={ids} selected={ids} onChange={vi.fn()} />);
    expect(box()).toHaveAttribute("aria-checked", "true");
  });

  it("marcar une os ids à seleção, no parcial também", async () => {
    const onChange = vi.fn();
    render(<SelectAllRow ids={ids} selected={["a", "x"]} onChange={onChange} />);
    await userEvent.click(screen.getByText("Selecionar tudo"));
    expect(onChange).toHaveBeenCalledWith(new Set(["a", "x", "b", "c"]));
  });

  it("desmarcar tira só os ids e preserva o que está fora", async () => {
    const onChange = vi.fn();
    render(<SelectAllRow ids={ids} selected={["a", "b", "c", "x"]} onChange={onChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledWith(new Set(["x"]));
  });

  it("label própria e desabilitado", async () => {
    const onChange = vi.fn();
    render(<SelectAllRow ids={ids} selected={[]} onChange={onChange} label="Todas as páginas" disabled />);
    await userEvent.click(screen.getByText("Todas as páginas"));
    expect(onChange).not.toHaveBeenCalled();
  });
});
