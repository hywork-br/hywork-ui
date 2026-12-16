import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Progress } from "./index";

describe("Progress do portal", () => {
  it("tem 8px, trilha cinza e preenchimento na cor do cliente", () => {
    render(<Progress value={60} aria-label="Avanço" />);
    const barra = screen.getByRole("progressbar", { name: "Avanço" });
    expect(barra).toHaveClass("h-2", "rounded-full", "bg-secondary");
    expect(barra).not.toHaveClass("bg-primary-ink/20");
    expect((barra.firstElementChild as HTMLElement).className).toContain("bg-primary-ink");
    expect((barra.firstElementChild as HTMLElement).style.transform).toBe("translateX(-40%)");
  });

  it("o tom de atenção mantém a trilha de aviso do core", () => {
    render(<Progress value={30} tone="attention" aria-label="Prazo" />);
    const barra = screen.getByRole("progressbar");
    expect(barra).toHaveClass("bg-warning/20");
    expect(barra).not.toHaveClass("bg-secondary");
  });

  it("a marca de referência continua funcionando", () => {
    render(<Progress value={50} marker={80} aria-label="Meta" />);
    expect(screen.getByRole("progressbar")).toHaveAccessibleDescription("Referência: 80%");
  });
});
