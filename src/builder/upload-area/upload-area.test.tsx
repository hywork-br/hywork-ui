import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { UploadArea } from "./index";

const arquivo = () => new File(["x"], "contrato.pdf", { type: "application/pdf" });
const titulo = "Arraste e solte arquivos aqui ou";

describe("UploadArea do portal", () => {
  it("é vertical, com o link na cor do cliente", () => {
    render(<UploadArea title={titulo} onSelect={() => undefined} />);
    const area = screen.getByRole("button");
    expect(area).toHaveClass("flex-col", "border-2", "border-dashed", "border-gray-200", "rounded-md", "p-5");
    const link = screen.getByText("escolha do seu computador");
    expect(link).toHaveClass("text-primary-ink", "font-semibold");
  });

  it("o texto do link é trocável e a descrição aparece", () => {
    render(<UploadArea title={titulo} actionLabel="escolha do dispositivo" description="Até 50 MB" onSelect={() => undefined} />);
    expect(screen.getByText("escolha do dispositivo")).toBeInTheDocument();
    expect(screen.getByText("Até 50 MB")).toBeInTheDocument();
  });

  it("arrastando, a borda e o fundo tomam a cor do cliente", () => {
    render(<UploadArea title={titulo} onSelect={() => undefined} />);
    const area = screen.getByRole("button");
    fireEvent.dragOver(area);
    expect(area).toHaveClass("border-primary-ink", "bg-primary/5");
    fireEvent.dragLeave(area);
    expect(area).not.toHaveClass("bg-primary/5");
  });

  it("devolve os arquivos soltos e ignora quando desabilitada", () => {
    const onSelect = vi.fn();
    const { rerender } = render(<UploadArea title={titulo} onSelect={onSelect} />);
    fireEvent.drop(screen.getByRole("button"), { dataTransfer: { files: [arquivo()] } });
    expect(onSelect).toHaveBeenCalledWith([expect.objectContaining({ name: "contrato.pdf" })]);
    onSelect.mockClear();
    rerender(<UploadArea title={titulo} onSelect={onSelect} disabled />);
    fireEvent.drop(screen.getByRole("button"), { dataTransfer: { files: [arquivo()] } });
    expect(onSelect).not.toHaveBeenCalled();
  });
});
