import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { NewsCard } from "./index";

const base = {
  title: "Nova política de trabalho híbrido começa em março",
  excerpt: "Entenda o que muda na rotina das equipes.",
  category: "Novidades",
  dateLabel: "12 de mar. 2026",
};

describe("NewsCard", () => {
  it("grade: capa de 200 com a categoria sobre a foto, sombra leve e canto de 8", () => {
    render(<NewsCard {...base} imageUrl="/a.png" data-testid="c" />);
    const root = screen.getByTestId("c");
    expect(root.className).toContain("rounded-md");
    expect(root.className).toContain("shadow-sm");
    expect(screen.getByText("Novidades").closest(".absolute")).not.toBeNull();
    expect(root.querySelector(".h-\\[200px\\]")).not.toBeNull();
    expect(screen.getByText("12 de mar. 2026")).toBeInTheDocument();
  });

  it("lista: miniatura de 80, linha divisória e título medium", () => {
    render(<NewsCard {...base} layout="list" data-testid="c" />);
    const root = screen.getByTestId("c");
    expect(root.className).toContain("border-b");
    expect(root.querySelector(".h-20.w-20")).not.toBeNull();
    expect(screen.getByText(base.title).className).toContain("font-medium");
  });

  it("sem capa, usa a foto genérica", () => {
    render(<NewsCard {...base} data-testid="c" />);
    expect(screen.getByTestId("c").querySelector("img")?.getAttribute("src")).toContain("unsplash");
  });

  it("o título abre pelo link ou pelo botão", () => {
    const onOpen = vi.fn();
    const { rerender } = render(<NewsCard {...base} href="/noticias/1" />);
    expect(screen.getByRole("link", { name: base.title })).toHaveAttribute("href", "/noticias/1");
    rerender(<NewsCard {...base} onOpen={onOpen} />);
    fireEvent.click(screen.getByRole("button", { name: base.title }));
    expect(onOpen).toHaveBeenCalled();
  });

  it("style por parte do administrador vence o padrão", () => {
    render(<NewsCard {...base} styles={{ title: { fontSize: 22, color: "rgb(1, 2, 3)" }, root: { borderRadius: 16 } }} data-testid="c" />);
    expect(screen.getByText(base.title)).toHaveStyle({ fontSize: "22px", color: "rgb(1, 2, 3)" });
    expect(screen.getByTestId("c")).toHaveStyle({ borderRadius: "16px" });
  });

  it.each(["grid", "list"] as const)("%s sem a foto: a categoria e as etiquetas continuam", (layout) => {
    const { container } = render(<NewsCard {...base} layout={layout} hideImage tags={<span>RH</span>} />);
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("Novidades")).toBeInTheDocument();
    expect(screen.getByText("RH")).toBeInTheDocument();
  });
});
