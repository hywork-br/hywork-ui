import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { AvatarBadge, BadgeIcon, badgeTextSize } from "./index";

const badge = { text: "Embaixador", color: "#e0207a", icon: <svg data-testid="ico" /> };

describe("AvatarBadge", () => {
  it("a partir de 64px escreve o texto em maiúsculas sobre a faixa da cor", () => {
    const { container } = render(<AvatarBadge name="Luiza Vieira" size={64} badge={badge} />);
    expect(container.querySelector("textPath")).toHaveTextContent("EMBAIXADOR");
    // faixa de vidro: camada com a cor do selo (via var, aceita hsl(var())) recortada na meia-lua
    const glass = container.querySelector("[data-glass]") as HTMLElement;
    expect(glass.style.getPropertyValue("--c")).toBe("#e0207a");
    expect(glass.style.getPropertyValue("--b")).toBe("2.8px");
    expect(glass.className).toContain("backdrop-filter:blur(var(--b))_saturate(1.4)");
    // faixa do protótipo (largura constante, pontas cortadas) na máscara; sem anel colorido na borda
    expect(glass.style.maskImage).toContain("transparent 71%");
    expect(container.querySelector("circle")).toBeNull();
    // texto com sombra, como no protótipo
    expect(container.querySelector("text")?.getAttribute("filter")).toMatch(/^url\(#.+-s\)$/);
  });

  it("abaixo de 64px fica só o anel, sem texto curvo", () => {
    const { container } = render(<AvatarBadge name="Luiza Vieira" size={63} badge={badge} />);
    expect(container.querySelector("text")).toBeNull();
    expect(container.querySelector("[data-glass]")).toBeNull();
    expect((container.querySelector("circle") as SVGElement).style.stroke).toBe("rgb(224, 32, 122)");
  });

  it("texto longo encolhe a letra para caber na faixa", () => {
    expect(badgeTextSize("Lider")).toBe(8);
    expect(badgeTextSize("Colaboradora")).toBeLessThan(badgeTextSize("Embaixador"));
  });

  it("sem foto mostra as iniciais; o selo fica no texto para leitor de tela", () => {
    render(<AvatarBadge name="Luiza Vieira" badge={badge} />);
    expect(screen.getByText("LV")).toBeInTheDocument();
    expect(screen.getByText("Embaixador", { selector: ".sr-only" })).toBeInTheDocument();
  });

  it("sem selo não desenha moldura", () => {
    const { container } = render(<AvatarBadge name="Luiza Vieira" />);
    expect(container.querySelector("svg")).toBeNull();
  });
});

describe("BadgeIcon", () => {
  it("círculo na cor do selo, ícone dentro e nome acessível", () => {
    render(<BadgeIcon badge={badge} />);
    const el = screen.getByRole("img", { name: "Embaixador" });
    expect(el).toHaveStyle({ backgroundColor: "rgb(224, 32, 122)", width: "16px" });
    expect(screen.getByTestId("ico")).toBeInTheDocument();
  });

  it("o foco mostra o texto do selo no tooltip", async () => {
    render(<BadgeIcon badge={badge} />);
    await userEvent.tab();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Embaixador");
  });
});
