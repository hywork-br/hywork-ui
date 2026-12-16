import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { DocumentCard } from "./index";

describe("DocumentCard", () => {
  it("mostra nome, tamanho e a prévia em fundo creme", () => {
    const { container } = render(<DocumentCard name="Relatório trimestral.pdf" sizeLabel="2,4 MB" />);
    expect(screen.getByText("Relatório trimestral.pdf")).toBeInTheDocument();
    expect(screen.getByText("2,4 MB")).toBeInTheDocument();
    expect(container.querySelector(".bg-hw-document-preview")).not.toBeNull();
    expect(container.querySelector("svg")).not.toBeNull();
  });

  it("a prévia pode ser outra coisa que o ícone", () => {
    const { container } = render(<DocumentCard name="a.png" preview={<img alt="miniatura" src="/a.png" />} />);
    expect(screen.getByAltText("miniatura")).toBeInTheDocument();
    expect(container.querySelector("svg")).toBeNull();
  });

  it("o nome abre o documento", () => {
    const onOpen = vi.fn();
    render(<DocumentCard name="a.pdf" onOpen={onOpen} />);
    fireEvent.click(screen.getByRole("button", { name: "a.pdf" }));
    expect(onOpen).toHaveBeenCalled();
  });

  it("sem ação o nome é só texto", () => {
    render(<DocumentCard name="a.pdf" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
  });
});
