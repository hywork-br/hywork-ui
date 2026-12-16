import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Counter } from "./index";

describe("Counter", () => {
  it("põe o círculo vermelho sobre o ícone", () => {
    render(
      <Counter count={3}>
        <svg data-testid="sino" />
      </Counter>,
    );
    expect(screen.getByTestId("sino")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("3");
    expect(screen.getByRole("status")).toHaveClass("bg-red-500", "rounded-full", "h-4", "-right-1", "-top-1");
  });

  it('mostra "99+" quando passa de 99', () => {
    render(<Counter count={150}>x</Counter>);
    expect(screen.getByRole("status")).toHaveTextContent("99+");
  });

  it("no limite exato, mostra o número", () => {
    render(<Counter count={99}>x</Counter>);
    expect(screen.getByRole("status")).toHaveTextContent(/^99$/);
  });

  it("some com zero", () => {
    render(<Counter count={0}>x</Counter>);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("aceita a fala do leitor de tela", () => {
    render(<Counter count={5} label="5 notificações novas">x</Counter>);
    expect(screen.getByRole("status", { name: "5 notificações novas" })).toBeInTheDocument();
  });
});
