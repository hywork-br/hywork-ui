import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { ImageViewer } from "./index";

const open = (props = {}) =>
  render(
    <ImageViewer open onOpenChange={() => {}} src="/a.png" alt="Foto da equipe" {...props}>
      <textarea aria-label="Comentar" />
      <p>Atividade &amp; Comentários</p>
    </ImageViewer>,
  );

describe("ImageViewer", () => {
  it("mostra a foto e a atividade ao lado", () => {
    open();
    expect(screen.getByRole("dialog", { name: "Foto da equipe" })).toBeInTheDocument();
    expect(screen.getByAltText("Foto da equipe")).toHaveAttribute("src", "/a.png");
    expect(screen.getByText("Atividade & Comentários")).toBeInTheDocument();
  });

  it("fecha com Esc", () => {
    const onOpenChange = vi.fn();
    open({ onOpenChange });
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("setas do teclado e botões trocam de foto; sem a função, a seta some", () => {
    const onPrevious = vi.fn();
    const onNext = vi.fn();
    const { rerender } = open({ onPrevious, onNext });
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowLeft" });
    fireEvent.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(onNext).toHaveBeenCalledTimes(2);
    expect(onPrevious).toHaveBeenCalledTimes(1);
    rerender(<ImageViewer open onOpenChange={() => {}} src="/a.png" alt="x" />);
    expect(screen.queryByRole("button", { name: "Próxima foto" })).toBeNull();
  });

  it("seta do teclado não troca a foto enquanto se digita na atividade", () => {
    const onNext = vi.fn();
    open({ onNext });
    fireEvent.keyDown(screen.getByLabelText("Comentar"), { key: "ArrowRight" });
    expect(onNext).not.toHaveBeenCalled();
  });

  it("o botão de fechar tem nome acessível e fecha", () => {
    const onOpenChange = vi.fn();
    open({ onOpenChange });
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("fechado, não renderiza", () => {
    render(<ImageViewer open={false} onOpenChange={() => {}} src="/a.png" alt="x" />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
