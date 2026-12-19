import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { standardProps } from "../block-element/standard";
import { Testimonial, initialsOf } from "./index";

const base = standardProps("Testimonial");
const three = [0, 1, 2].map((i) => ({ quote: `Frase ${i}`, name: `Pessoa Número${i}`, role: "Cargo" }));

describe("Testimonial", () => {
  it("chega no modelo Destaque, com frase grande, nome e cargo", () => {
    render(<Testimonial {...base} />);
    expect(document.querySelector("[data-model]")).toHaveAttribute("data-model", "highlight");
    expect(screen.getByText(/Escreva aqui a fala/)).toHaveStyle({ fontSize: "24px" });
    expect(screen.getByText("Cargo · Área")).toBeInTheDocument();
  });

  it("[US13-2] sem foto, aparecem as iniciais do nome no lugar dela", () => {
    render(<Testimonial {...base} items={[{ quote: "x", name: "Maria da Silva Souza" }]} />);
    expect(screen.getByText("MS")).toBeInTheDocument();
    expect(initialsOf("Ana")).toBe("AN");
    expect(initialsOf("  ")).toBe("");
  });

  it("[US13-3] o modelo Cards põe os depoimentos lado a lado no desktop e um embaixo do outro no celular", () => {
    render(<Testimonial {...base} model="cards" items={three} />);
    const list = screen.getByRole("list");
    expect(list.style.getPropertyValue("--hw-cols")).toBe("3");
    expect(list.style.getPropertyValue("--hw-cols-m")).toBe("1");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("as aspas usam a cor principal", () => {
    const { container } = render(<Testimonial {...base} accentColor="#ff0000" />);
    expect(container.querySelector("figure > span")).toHaveStyle({ color: "#ff0000" });
  });
});
