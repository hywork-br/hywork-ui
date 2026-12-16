import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { contrastRatio, parseHex, rgbToHsl } from "../../theme/brand";
import { Badge } from "./index";

const hsl = (css: string) => rgbToHsl(css.match(/\d+/g)!.slice(0, 3).map(Number) as [number, number, number]);

describe("Badge do portal", () => {
  it("status: pílula em tom suave por padrão", () => {
    render(<Badge variant="attention">Pendente</Badge>);
    expect(screen.getByText("Pendente")).toHaveClass(
      "rounded-full",
      "px-2.5",
      "py-1",
      "bg-hw-status-warning/15",
      "text-hw-status-warning",
    );
  });

  it("o tom cheio continua disponível", () => {
    render(
      <Badge variant="positive" tone="solid">
        Ativo
      </Badge>,
    );
    expect(screen.getByText("Ativo")).toHaveClass("bg-hw-status-success-fill");
  });

  it("sem color, a etiqueta é a pílula cinza neutra", () => {
    render(<Badge variant="neutral">Comunicação</Badge>);
    expect(screen.getByText("Comunicação")).toHaveClass("bg-muted", "text-muted-foreground");
  });

  it("com color, o fundo é a cor a 15% e o texto passa 4,5:1", () => {
    render(<Badge color="#f59e0b">Eventos</Badge>);
    const el = screen.getByText("Eventos");
    expect(el.style.backgroundColor).toBe("rgba(245, 158, 11, 0.15)");
    expect(el).not.toHaveClass("bg-primary");
    const fundo = rgbToHsl(parseHex("#f59e0b")!.map((c) => Math.round(255 * 0.85 + c * 0.15)) as [number, number, number]);
    expect(contrastRatio(hsl(el.style.color), fundo)).toBeGreaterThanOrEqual(4.5);
  });

  it("cor inválida cai na variante", () => {
    render(<Badge color="vermelho">Outra</Badge>);
    const el = screen.getByText("Outra");
    expect(el.style.backgroundColor).toBe("");
    expect(el).toHaveClass("bg-primary");
  });
});
