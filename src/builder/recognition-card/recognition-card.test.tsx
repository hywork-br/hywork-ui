import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { RecognitionCard } from "./index";

describe("RecognitionCard", () => {
  it("mostra nome, mensagem e a moldura de polaroid", () => {
    const { container } = render(<RecognitionCard name="Ana Ribeiro" message="Obrigada pelo lançamento." />);
    expect(screen.getByText("Ana Ribeiro")).toBeInTheDocument();
    expect(screen.getByText("Obrigada pelo lançamento.")).toBeInTheDocument();
    expect(container.querySelector(".rotate-1")?.className).toContain("shadow-lg");
  });

  it("sem foto, as iniciais ocupam a moldura", () => {
    render(<RecognitionCard name="Ana Ribeiro" message="Valeu" />);
    expect(screen.getByText("AR")).toBeInTheDocument();
  });

  it("o selo da categoria fica junto da foto, dentro da moldura", () => {
    const { container } = render(<RecognitionCard name="Ana" message="Valeu" photoBadge={<span>selo</span>} />);
    expect(container.querySelector(".rotate-1")).toContainElement(screen.getByText("selo"));
  });

  it("style por parte vence", () => {
    render(<RecognitionCard name="Ana" message="Valeu" styles={{ message: { color: "rgb(1, 2, 3)" } }} />);
    expect(screen.getByText("Valeu")).toHaveStyle({ color: "rgb(1, 2, 3)" });
  });
});
