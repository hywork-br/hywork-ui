import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { TreeSelect, type TreeSelectNode } from "./index";

const nodes: TreeSelectNode[] = [
  {
    id: "p", label: "Produto",
    children: [{ id: "e", label: "Engenharia", meta: "17 pessoas" }, { id: "d", label: "Delivery" }],
  },
  { id: "m", label: "Marketing" },
];

function Host({ initial = [] as string[], onChange = vi.fn(), ...rest }: Partial<React.ComponentProps<typeof TreeSelect>> & { initial?: string[] }) {
  const [sel, setSel] = React.useState(initial);
  return <TreeSelect nodes={nodes} searchPlaceholder="Pesquisar área" {...rest} selected={sel} onChange={(ids) => { setSel(ids); onChange(ids); }} />;
}
const item = (n: string) => screen.getByRole("treeitem", { name: n });

describe("TreeSelect", () => {
  it("expõe árvore, níveis e aria-expanded só nos pais", () => {
    render(<Host />);
    expect(screen.getByRole("tree")).toBeInTheDocument();
    expect(item("Produto")).toHaveAttribute("aria-expanded", "true");
    expect(item("Engenharia")).toHaveAttribute("aria-level", "2");
    expect(item("Engenharia")).not.toHaveAttribute("aria-expanded");
  });

  it("marcar o pai marca os filhos; desmarcar um filho deixa o pai misto", async () => {
    const onChange = vi.fn();
    render(<Host onChange={onChange} />);
    await userEvent.click(screen.getByText("Produto"));
    expect(onChange).toHaveBeenLastCalledWith(expect.arrayContaining(["p", "e", "d"]));
    expect(item("Produto")).toHaveAttribute("aria-checked", "true");
    await userEvent.click(screen.getByText("Delivery"));
    expect(item("Delivery")).toHaveAttribute("aria-checked", "false");
    expect(item("Engenharia")).toHaveAttribute("aria-checked", "true");
    expect(item("Produto")).toHaveAttribute("aria-checked", "mixed");
    expect([...onChange.mock.lastCall![0]].sort()).toEqual(["e"]);
  });

  it("marcar todos os filhos marca o pai", async () => {
    render(<Host initial={["e"]} />);
    expect(item("Produto")).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(screen.getByText("Delivery"));
    expect(item("Produto")).toHaveAttribute("aria-checked", "true");
  });

  it("a seta fecha e abre o grupo sem marcar", async () => {
    const onChange = vi.fn();
    render(<Host onChange={onChange} />);
    await userEvent.click(screen.getByTestId("toggle-p"));
    expect(item("Produto")).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("treeitem", { name: "Engenharia" })).toBeNull();
    await userEvent.click(screen.getByTestId("toggle-p"));
    expect(screen.getByRole("treeitem", { name: "Engenharia" })).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("busca filtra mantendo o caminho; sem resultado mostra a mensagem", async () => {
    render(<Host emptyMessage="Nada." />);
    await userEvent.type(screen.getByPlaceholderText("Pesquisar área"), "engen");
    expect(item("Engenharia")).toBeInTheDocument();
    expect(item("Produto")).toBeInTheDocument();
    expect(screen.queryByRole("treeitem", { name: "Marketing" })).toBeNull();
    await userEvent.clear(screen.getByPlaceholderText("Pesquisar área"));
    await userEvent.type(screen.getByPlaceholderText("Pesquisar área"), "zzz");
    expect(screen.getByText("Nada.")).toBeInTheDocument();
  });

  it("teclado: setas navegam, espaço marca, seta esquerda fecha", async () => {
    render(<Host />);
    item("Produto").focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(item("Engenharia")).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(item("Engenharia")).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{ArrowLeft}");
    expect(item("Produto")).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(item("Produto")).toHaveAttribute("aria-expanded", "false");
  });

  it("rodapé: nó fixo ou função dos marcados", () => {
    const { unmount } = render(<Host footer={<b>fixo</b>} />);
    expect(screen.getByText("fixo")).toBeInTheDocument();
    unmount();
    render(<Host initial={["m"]} footer={(s) => <b>{s.length} marcado</b>} />);
    expect(screen.getByText("1 marcado")).toBeInTheDocument();
  });
});
