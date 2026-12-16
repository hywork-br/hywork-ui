import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { BackButton } from "./index";

describe("BackButton do portal", () => {
  it("é um botão com seta e o texto Voltar", () => {
    render(<BackButton />);
    const botao = screen.getByRole("button", { name: "Voltar" });
    expect(botao).toHaveClass("text-sm", "font-semibold", "text-foreground", "hover:underline", "gap-1");
    expect(botao).toHaveAttribute("type", "button");
    expect(botao.querySelector("svg")).toHaveClass("h-4", "w-4");
  });

  it("troca o texto e dispara o clique", async () => {
    const onClick = vi.fn();
    render(<BackButton onClick={onClick}>Voltar para álbuns</BackButton>);
    await userEvent.click(screen.getByRole("button", { name: "Voltar para álbuns" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("vira link por asChild, com a seta dentro dele", () => {
    render(
      <BackButton asChild>
        <a href="/albuns">Voltar</a>
      </BackButton>,
    );
    const link = screen.getByRole("link", { name: "Voltar" });
    expect(link).toHaveAttribute("href", "/albuns");
    expect(link).toHaveClass("font-semibold", "hover:underline");
    expect(link.querySelector("svg")).not.toBeNull();
    expect(link).not.toHaveAttribute("type");
  });
});
