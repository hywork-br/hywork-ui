import { describe, expect, it } from "vitest";
import { act, render, screen } from "@testing-library/react";

import { Toaster } from "./index";
import { toast } from "../../core/toast";

describe("Toast do portal", () => {
  it("cartão branco de uma linha com ícone de confirmação", () => {
    const { container } = render(<Toaster />);
    act(() => {
      toast({ title: "Evidência enviada. Ela está em análise." });
    });
    const cartao = screen.getByText("Evidência enviada. Ela está em análise.").closest("li");
    expect(cartao).toHaveClass("rounded-md", "border-gray-200", "bg-background", "text-[13px]");
    expect(cartao?.querySelector("svg.text-emerald-600")).not.toBeNull();
    expect(container).toBeTruthy();
  });

  it("erro também é cartão branco, com o ícone vermelho (sem fundo cheio)", () => {
    render(<Toaster />);
    act(() => {
      toast({ variant: "destructive", title: "Não foi possível salvar" });
    });
    const cartao = screen.getByText("Não foi possível salvar").closest("li");
    expect(cartao).toHaveClass("bg-background");
    expect(cartao).not.toHaveClass("bg-destructive", "destructive");
    expect(cartao?.querySelector("svg.text-destructive")).not.toBeNull();
  });
});
