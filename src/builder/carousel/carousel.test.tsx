import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

// O jsdom não tem layout: o Embla é trocado por um de mentira com 3 slides.
const api = {
  scrollSnapList: () => [0, 1, 2],
  selectedScrollSnap: () => 1,
  scrollTo: vi.fn(),
  canScrollPrev: () => true,
  canScrollNext: () => true,
  scrollPrev: vi.fn(),
  scrollNext: vi.fn(),
  on: vi.fn(),
  off: vi.fn(),
};
vi.mock("embla-carousel-react", () => ({ default: () => [() => {}, api] }));

import { Carousel, CarouselArrow, CarouselIndicators, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./index";

const renderCarousel = () =>
  render(
    <Carousel>
      <CarouselContent>
        <CarouselItem>A</CarouselItem>
        <CarouselItem>B</CarouselItem>
        <CarouselItem>C</CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>,
  );

describe("Carousel do portal", () => {
  it("as setas ficam sobre o conteúdo, redondas, com nome acessível", () => {
    renderCarousel();
    for (const [nome, lado] of [["Anterior", "left-2"], ["Próximo", "right-2"]] as const) {
      const b = screen.getByRole("button", { name: nome });
      expect(b.className).toContain("absolute");
      expect(b.className).toContain(lado);
      expect(b.className).toContain("rounded-full");
      expect(b.className).toContain("bg-white/55");
      expect(b.className).not.toContain("h-7");
    }
  });

  it("o indicador tem um ponto por slide, o ativo mais largo na cor do cliente", () => {
    renderCarousel();
    const dots = screen.getAllByRole("button", { name: /Ir para o item/ });
    expect(dots).toHaveLength(3);
    expect(dots[1].className).toContain("w-6");
    expect(dots[1].className).toContain("bg-primary");
    expect(dots[1]).toHaveAttribute("aria-current", "true");
    expect(dots[0].className).toContain("w-2");
    expect(dots[0].className).toContain("bg-gray-300");
  });

  it("clicar no ponto vai ao slide", () => {
    renderCarousel();
    screen.getByRole("button", { name: "Ir para o item 3" }).click();
    expect(api.scrollTo).toHaveBeenCalledWith(2);
  });

  it("mantém o papel de carrossel e aceita className na raiz", () => {
    render(<Carousel className="max-w-xs"><CarouselContent><CarouselItem>A</CarouselItem></CarouselContent></Carousel>);
    const r = screen.getByRole("region");
    expect(r).toHaveAttribute("aria-roledescription", "carousel");
    expect(r.className).toContain("max-w-xs");
  });

  it("seta e indicador soltos servem ao carrossel com motor próprio, com a cor do administrador", () => {
    const onSelect = vi.fn();
    const onClick = vi.fn();
    render(
      <>
        <CarouselArrow direction="next" onClick={onClick} />
        <CarouselIndicators count={2} selected={0} onSelect={onSelect} activeColor="#ff0000" />
      </>,
    );
    screen.getByRole("button", { name: "Próximo" }).click();
    expect(onClick).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Ir para o item 1" })).toHaveStyle({ backgroundColor: "#ff0000" });
    screen.getByRole("button", { name: "Ir para o item 2" }).click();
    expect(onSelect).toHaveBeenCalledWith(1);
  });
});
