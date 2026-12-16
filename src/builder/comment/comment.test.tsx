import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import { Comment, CommentComposer } from "./index";

describe("Comment", () => {
  it("mostra autor, tempo e texto no cartão cinza", () => {
    render(<Comment authorName="Ana Ribeiro" timeLabel="2h" text="Parabéns pela entrega, time!" data-testid="c" />);
    expect(screen.getByText("Ana Ribeiro")).toBeInTheDocument();
    expect(screen.getByText("2h")).toBeInTheDocument();
    expect(screen.getByText("Parabéns pela entrega, time!")).toBeInTheDocument();
    expect(screen.getByText("AR")).toBeInTheDocument();
    expect(screen.getByText("Ana Ribeiro").closest(".bg-gray-50")).not.toBeNull();
  });

  it("Gostei e Responder só existem com a ação, e avisam o clique", () => {
    const onLike = vi.fn();
    const onReply = vi.fn();
    const { rerender } = render(<Comment authorName="A" text="x" />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<Comment authorName="A" text="x" onLike={onLike} onReply={onReply} />);
    fireEvent.click(screen.getByRole("button", { name: "Gostei" }));
    fireEvent.click(screen.getByRole("button", { name: "Responder" }));
    expect(onLike).toHaveBeenCalled();
    expect(onReply).toHaveBeenCalled();
  });

  it("resposta fica sem fundo cinza e com foto de 30", () => {
    const { container } = render(<Comment reply authorName="Bruno Lima" text="x" />);
    expect(container.querySelector(".bg-gray-50")).toBeNull();
    expect(container.querySelector(".h-\\[30px\\]")).not.toBeNull();
  });

  it("as respostas entram abaixo", () => {
    render(<Comment authorName="A" text="x"><Comment reply authorName="Bruno" text="resposta" /></Comment>);
    expect(screen.getByText("resposta")).toBeInTheDocument();
  });
});

describe("CommentComposer", () => {
  it("envia o texto aparado e limpa o campo", () => {
    const onSubmit = vi.fn();
    render(<CommentComposer onSubmit={onSubmit} />);
    const campo = screen.getByPlaceholderText("Adicione um comentário…");
    fireEvent.change(campo, { target: { value: "  Muito bom  " } });
    fireEvent.click(screen.getByRole("button", { name: "Enviar comentário" }));
    expect(onSubmit).toHaveBeenCalledWith("Muito bom");
    expect(campo).toHaveValue("");
  });

  it("vazio, não envia e o botão fica desabilitado", () => {
    const onSubmit = vi.fn();
    render(<CommentComposer onSubmit={onSubmit} />);
    expect(screen.getByRole("button", { name: "Enviar comentário" })).toBeDisabled();
    fireEvent.keyDown(screen.getByPlaceholderText("Adicione um comentário…"), { key: "Enter" });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("Enter envia; Shift+Enter quebra a linha", () => {
    const onSubmit = vi.fn();
    render(<CommentComposer onSubmit={onSubmit} />);
    const campo = screen.getByPlaceholderText("Adicione um comentário…");
    fireEvent.change(campo, { target: { value: "Oi" } });
    fireEvent.keyDown(campo, { key: "Enter", shiftKey: true });
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.keyDown(campo, { key: "Enter" });
    expect(onSubmit).toHaveBeenCalledWith("Oi");
  });

  it("falha no envio: o texto fica no campo", async () => {
    render(<CommentComposer onSubmit={async () => false} />);
    const campo = screen.getByPlaceholderText("Adicione um comentário…");
    fireEvent.change(campo, { target: { value: "Oi" } });
    fireEvent.click(screen.getByRole("button", { name: "Enviar comentário" }));
    await waitFor(() => expect(campo).toBeEnabled());
    expect(campo).toHaveValue("Oi");
  });

  it("com limite, mostra a contagem", () => {
    render(<CommentComposer onSubmit={vi.fn()} maxLength={50} />);
    fireEvent.change(screen.getByPlaceholderText("Adicione um comentário…"), { target: { value: "Oi" } });
    expect(screen.getByText("2/50")).toBeInTheDocument();
  });
});
