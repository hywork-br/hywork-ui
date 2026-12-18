import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { EventCard } from "./index";

describe("EventCard", () => {
  it("mostra título, categoria e data", () => {
    render(<EventCard title="Reunião de alinhamento" category="Reunião" dateLabel="12 mar, 14:00" />);
    expect(screen.getByText("Reunião de alinhamento")).toBeInTheDocument();
    expect(screen.getByText("Reunião")).toBeInTheDocument();
    expect(screen.getByText("12 mar, 14:00")).toBeInTheDocument();
  });

  it("a cor da categoria pinta barra e selos; sem ela, é a do cliente", () => {
    const { rerender } = render(<EventCard title="T" category="Cat" dateLabel="D" color="rgb(10, 20, 30)" />);
    expect(screen.getByText("Cat")).toHaveStyle({ backgroundColor: "rgb(10, 20, 30)" });
    rerender(<EventCard title="T" category="Cat" dateLabel="D" />);
    expect(screen.getByText("Cat").className).toContain("bg-primary");
  });

  it("com onOpen vira botão e avisa o clique", () => {
    const onOpen = vi.fn();
    render(<EventCard title="T" onOpen={onOpen} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onOpen).toHaveBeenCalled();
  });

  it("sem onOpen não é botão; style do administrador vence", () => {
    render(<EventCard title="T" styles={{ root: { backgroundColor: "rgb(1, 2, 3)" } }} data-testid="e" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByTestId("e")).toHaveStyle({ backgroundColor: "rgb(1, 2, 3)" });
  });
});
