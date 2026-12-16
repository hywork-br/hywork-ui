import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { ReactionsList } from "./index";

const reactions = [
  { id: "like", label: "Gostei", icon: <i>L</i> },
  { id: "love", label: "Amei", icon: <i>A</i> },
];
const people = [
  { id: "1", name: "Bruno Lima", reaction: "like" },
  { id: "2", name: "Carla Souza", reaction: "love" },
  { id: "3", name: "Diego Alves", reaction: "like" },
];

describe("ReactionsList", () => {
  it("abre em Todas, com a contagem e todas as pessoas", () => {
    render(<ReactionsList reactions={reactions} people={people} />);
    const todas = screen.getByRole("tab", { name: /Todas/ });
    expect(todas).toHaveAttribute("aria-selected", "true");
    expect(todas).toHaveTextContent("Todas3");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getAllByText("Gostei").length).toBeGreaterThan(0);
  });

  it("cada aba mostra só quem deu aquela reação", () => {
    render(<ReactionsList reactions={reactions} people={people} />);
    fireEvent.click(screen.getByRole("tab", { name: "Amei 1" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("Carla Souza")).toBeInTheDocument();
  });

  it("reação sem ninguém não ganha aba", () => {
    render(<ReactionsList reactions={reactions} people={people.filter((p) => p.reaction === "like")} />);
    expect(screen.queryByRole("tab", { name: /Amei/ })).toBeNull();
  });

  it("as setas trocam de aba", () => {
    render(<ReactionsList reactions={reactions} people={people} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: /Todas/ }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Gostei 2" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});
