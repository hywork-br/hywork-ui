import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { DEFAULT_FALLBACK_IMAGE, ImageWithFallback } from "./index";

describe("ImageWithFallback", () => {
  it("mostra a URL recebida", () => {
    render(<ImageWithFallback src="/a.png" alt="Capa" />);
    expect(screen.getByAltText("Capa")).toHaveAttribute("src", "/a.png");
  });

  it("sem URL, usa a foto padrão", () => {
    render(<ImageWithFallback alt="Capa" />);
    expect(screen.getByAltText("Capa")).toHaveAttribute("src", DEFAULT_FALLBACK_IMAGE);
  });

  it("URL que falha troca pela alternativa", () => {
    render(<ImageWithFallback src="/quebrada.png" fallbackSrc="/b.png" alt="Capa" />);
    fireEvent.error(screen.getByAltText("Capa"));
    expect(screen.getByAltText("Capa")).toHaveAttribute("src", "/b.png");
  });

  it("se a alternativa também falha, fica a área neutra com o nome acessível", () => {
    render(<ImageWithFallback src="/x.png" fallbackSrc="/b.png" alt="Capa" />);
    fireEvent.error(screen.getByAltText("Capa"));
    fireEvent.error(screen.getByAltText("Capa"));
    expect(screen.getByRole("img", { name: "Capa" }).tagName).toBe("DIV");
  });

  it("URL nova depois da falha tenta de novo", () => {
    const { rerender } = render(<ImageWithFallback src="/x.png" alt="Capa" />);
    fireEvent.error(screen.getByAltText("Capa"));
    rerender(<ImageWithFallback src="/y.png" alt="Capa" />);
    expect(screen.getByAltText("Capa")).toHaveAttribute("src", "/y.png");
  });
});
