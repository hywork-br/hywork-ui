import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { PersonRow } from "./index";

const row = (props = {}) => render(<ul><PersonRow name="Ana Ribeiro" description="Analista de Marketing" {...props} /></ul>);

describe("PersonRow", () => {
  it("mostra nome, cargo e as iniciais sem foto", () => {
    row();
    expect(screen.getByText("Ana Ribeiro")).toBeInTheDocument();
    expect(screen.getByText("Analista de Marketing")).toBeInTheDocument();
    expect(screen.getByText("AR")).toBeInTheDocument();
  });

  it("o botão usa a cor do cliente e avisa o clique", () => {
    const onAction = vi.fn();
    row({ actionLabel: "Parabenizar", onAction });
    const b = screen.getByRole("button", { name: "Parabenizar" });
    expect(b.className).toContain("bg-primary");
    expect(b.className).not.toContain("pink");
    fireEvent.click(b);
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it("sem actionLabel não há botão", () => {
    row();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("className e style por parte do administrador chegam e vencem", () => {
    row({ classNames: { name: "text-lg" }, styles: { name: { color: "rgb(1, 2, 3)" }, root: { backgroundColor: "rgb(4, 5, 6)" } } });
    expect(screen.getByText("Ana Ribeiro")).toHaveStyle({ color: "rgb(1, 2, 3)" });
    expect(screen.getByRole("listitem")).toHaveStyle({ backgroundColor: "rgb(4, 5, 6)" });
  });

  it("aceita a foto pronta e os selos ao lado do nome", () => {
    row({ avatar: <i data-testid="foto" />, nameExtra: <i data-testid="selo" /> });
    expect(screen.getByTestId("foto")).toBeInTheDocument();
    expect(screen.getByTestId("selo")).toBeInTheDocument();
    expect(screen.queryByText("AR")).toBeNull();
  });
});
