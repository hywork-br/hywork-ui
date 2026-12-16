import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LayoutGrid, List } from "lucide-react";

import { IconRadioGroup } from "./index";

const options = [
  { value: "grade", label: "Grade", icon: <LayoutGrid /> },
  { value: "lista", label: "Lista", icon: <List /> },
];

describe("IconRadioGroup do portal", () => {
  it("é um grupo de radios com nome acessível por opção", () => {
    render(<IconRadioGroup value="grade" onChange={() => undefined} options={options} label="Visualização" />);
    expect(screen.getByRole("radiogroup", { name: "Visualização" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Grade" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Lista" })).not.toBeChecked();
  });

  it("desenha o trilho cinza e o escolhido em branco com sombra", () => {
    const { container } = render(<IconRadioGroup value="grade" onChange={() => undefined} options={options} />);
    expect(container.querySelector(".bg-gray-100")).toHaveClass("h-10", "gap-1", "rounded-xl", "p-1");
    const botao = screen.getByRole("radio", { name: "Grade" }).nextElementSibling;
    expect(botao).toHaveClass("h-8", "w-8", "rounded-lg", "text-gray-500", "peer-checked:bg-white", "peer-checked:text-gray-900", "peer-checked:shadow-sm");
  });

  it("devolve o valor escolhido", async () => {
    const onChange = vi.fn();
    render(<IconRadioGroup value="grade" onChange={onChange} options={options} />);
    await userEvent.click(screen.getByRole("radio", { name: "Lista" }));
    expect(onChange).toHaveBeenCalledWith("lista");
  });
});
