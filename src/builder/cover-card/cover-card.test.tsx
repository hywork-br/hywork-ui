import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { CoverCard } from "./index";

describe("CoverCard", () => {
  it("mostra título, selos brancos e a barra com a porcentagem", () => {
    render(<CoverCard title="Liderança na prática" badges={["Curso", "Aprendizado"]} progress={40} imageUrl="/a.png" />);
    expect(screen.getByText("Liderança na prática")).toBeInTheDocument();
    expect(screen.getByText("Curso").className).toContain("bg-white/95");
    expect(screen.getByText("Curso").className).toContain("rounded-full");
    const bar = screen.getByRole("progressbar", { name: "Liderança na prática" });
    expect(bar).toHaveAttribute("aria-valuenow", "40");
    expect(bar.firstElementChild).toHaveStyle({ width: "40%" });
    expect(screen.getByText("40%")).toBeInTheDocument();
  });

  it("sem progresso não há barra; progresso fora de 0 a 100 é limitado", () => {
    const { rerender } = render(<CoverCard title="T" />);
    expect(screen.queryByRole("progressbar")).toBeNull();
    rerender(<CoverCard title="T" progress={150} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });

  it("o título abre o card", () => {
    const onOpen = vi.fn();
    render(<CoverCard title="T" onOpen={onOpen} />);
    fireEvent.click(screen.getByRole("button", { name: "T" }));
    expect(onOpen).toHaveBeenCalled();
  });

  it("style por parte vence", () => {
    render(<CoverCard title="T" styles={{ title: { color: "rgb(1, 2, 3)" } }} />);
    expect(screen.getByText("T")).toHaveStyle({ color: "rgb(1, 2, 3)" });
  });
});
