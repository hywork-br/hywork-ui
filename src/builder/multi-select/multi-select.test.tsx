import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { MultiSelect } from "./index";

const options = [
  { value: "mkt", label: "Marketing" },
  { value: "vendas", label: "Vendas" },
];

describe("MultiSelect do portal", () => {
  it("mostra as escolhidas em etiquetas cinza retangulares, dentro do campo", () => {
    render(<MultiSelect aria-label="Áreas" options={options} value={["mkt", "vendas"]} onChange={() => undefined} />);
    const campo = screen.getByRole("combobox", { name: "Áreas" });
    const etiqueta = screen.getByText("Marketing");
    expect(campo).toContainElement(etiqueta);
    expect(etiqueta).toHaveClass("rounded-md", "bg-secondary", "px-1", "py-0.5", "text-gray-700", "text-xs", "font-semibold");
    expect(etiqueta).not.toHaveClass("rounded-full");
  });

  it("vazio, mostra o texto de apoio", () => {
    render(<MultiSelect aria-label="Áreas" options={options} value={[]} onChange={() => undefined} placeholder="Escolha" />);
    expect(screen.getByText("Escolha")).toBeInTheDocument();
  });
});
