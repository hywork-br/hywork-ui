import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Card, CardContent } from "./index";

describe("Card do portal", () => {
  it("tem canto de 16, sem borda e com sombra leve", () => {
    render(<Card data-testid="c" />);
    const c = screen.getByTestId("c").className;
    expect(c).toContain("rounded-xl");
    expect(c).toContain("border-0");
    expect(c).toContain("shadow-sm");
    expect(c).not.toContain("rounded-lg");
  });

  it("className e style do consumidor vencem", () => {
    render(<Card data-testid="c" className="rounded-none" style={{ borderRadius: 4 }} />);
    expect(screen.getByTestId("c").className).toContain("rounded-none");
    expect(screen.getByTestId("c")).toHaveStyle({ borderRadius: "4px" });
  });

  it("CardContent tem respiro de 24 nos quatro lados", () => {
    render(<CardContent data-testid="cc" />);
    const c = screen.getByTestId("cc").className;
    expect(c).toContain("p-6");
    expect(c).not.toContain("pt-0");
  });
});
