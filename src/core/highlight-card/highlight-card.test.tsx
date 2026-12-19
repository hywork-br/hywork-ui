import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { standardProps } from "../block-element/standard";
import { HighlightCard } from "./index";

const base = standardProps("HighlightCard");

describe("HighlightCard", () => {
  it("[US08-1] chega no Destaque escuro, com o conteúdo de exemplo", () => {
    render(<HighlightCard {...base} />);
    expect(document.querySelector("[data-model]")).toHaveAttribute("data-model", "dark");
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Uma curiosidade que merece destaque");
    expect(screen.getByText("VOCÊ SABIA?")).toBeInTheDocument();
  });

  it("[US08-2] no escuro, o fundo é a cor do texto e o texto é claro", () => {
    render(<HighlightCard {...base} textColor="#112233" />);
    const frame = document.querySelector<HTMLElement>("[data-element]")!;
    expect(frame.style.backgroundColor).toBe("rgb(17, 34, 51)");
    expect(screen.getByRole("heading")).toHaveStyle({ color: "#FFFFFF" });
    expect(screen.getByText(/Use este card/)).toHaveStyle({ color: "#FFFFFF" });
  });

  it("o trecho destacado do título sai em itálico na cor principal", () => {
    render(<HighlightCard {...base} accentColor="#ff0000" />);
    const em = screen.getByText("merece destaque");
    expect(em.tagName).toBe("EM");
    expect(em).toHaveStyle({ color: "#ff0000" });
  });

  it("[US08-3] a Nota tem só a barra de 3px e o texto, sem fundo e sem borda", () => {
    render(<HighlightCard {...base} model="note" accentColor="#ff0000" />);
    const frame = document.querySelector<HTMLElement>("[data-element]")!;
    expect(frame.style.backgroundColor).toBe("transparent");
    expect(frame.style.borderWidth).toBe("0px");
    expect(document.querySelector<HTMLElement>("[data-model]")!.style.borderLeft).toBe("3px solid rgb(255, 0, 0)");
  });

  it("[US08-4] 3 dados lado a lado ficam um embaixo do outro no celular, com divisória", () => {
    render(<HighlightCard {...base} stats={[{ value: "1", caption: "a" }, { value: "2", caption: "b" }, { value: "3", caption: "c" }]} />);
    const list = document.querySelector("dl")!;
    expect(list).toHaveClass("flex-col", "sm:flex-row");
    expect(list.children[1]).toHaveClass("border-t", "sm:border-l");
    expect(list.children[0].className).not.toMatch(/border-t/);
  });

  it("sem conteúdo nenhum, o colaborador não vê nada", () => {
    const { container } = render(<HighlightCard model="dark" />);
    expect(container.querySelector("[data-element]")).toBeNull();
  });
});
