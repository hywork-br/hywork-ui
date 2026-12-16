import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { AvatarImage } from "../../core/avatar";
import { Avatar, AvatarFallback } from "./index";

describe("Avatar do portal", () => {
  it("as iniciais ficam em branco sobre a cor do cliente", () => {
    render(<Avatar><AvatarFallback>AR</AvatarFallback></Avatar>);
    const f = screen.getByText("AR").className;
    expect(f).toContain("bg-primary");
    expect(f).toContain("text-primary-foreground");
    expect(f).not.toContain("bg-muted");
  });

  it("com tom, mantém o do core", () => {
    render(<Avatar><AvatarFallback tone="success">AR</AvatarFallback></Avatar>);
    const f = screen.getByText("AR");
    expect(f).toHaveAttribute("data-tone", "success");
    expect(f.className).not.toContain("bg-primary ");
  });

  it("o tamanho segue pelo className, como no core", () => {
    render(<Avatar data-testid="a" className="h-6 w-6"><AvatarImage src="x.png" alt="" /><AvatarFallback>AR</AvatarFallback></Avatar>);
    const c = screen.getByTestId("a").className;
    expect(c).toContain("h-6");
    expect(c).not.toContain("h-10");
    expect(c).not.toContain("border-[6px]");
  });

  it("framed põe a borda branca grossa e a sombra", () => {
    render(<Avatar framed data-testid="a" className="h-36 w-36" />);
    const c = screen.getByTestId("a").className;
    expect(c).toContain("border-[6px]");
    expect(c).toContain("border-white");
    expect(c).toContain("shadow-hw-avatar");
  });
});
