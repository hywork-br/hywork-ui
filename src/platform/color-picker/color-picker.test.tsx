import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ColorPicker, normalizeHex } from "./index";

const swatches = [
  { value: "#e0207a", label: "Rosa" },
  { value: "#2b6fe0", label: "Azul" },
];

function Host({ onChange = vi.fn(), initial = "#e0207a", ...rest }: Partial<React.ComponentProps<typeof ColorPicker>> & { initial?: string }) {
  const [v, setV] = React.useState(initial);
  return <ColorPicker label="Cor" swatches={swatches} {...rest} value={v} onChange={(h) => { setV(h); onChange(h); }} />;
}

describe("ColorPicker", () => {
  it("normalizeHex aceita com ou sem # e devolve minúsculo", () => {
    expect(normalizeHex("E0207A")).toBe("#e0207a");
    expect(normalizeHex(" #2B6FE0 ")).toBe("#2b6fe0");
    expect(normalizeHex("#12345")).toBeNull();
    expect(normalizeHex("#gggggg")).toBeNull();
  });

  it("amostras são radios com nome; a do valor atual vem marcada", () => {
    render(<Host />);
    expect(screen.getByRole("radiogroup", { name: "Cor" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Rosa" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Azul" })).not.toBeChecked();
  });

  it("clicar numa amostra chama onChange e atualiza o campo", async () => {
    const onChange = vi.fn();
    render(<Host onChange={onChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "Azul" }));
    expect(onChange).toHaveBeenCalledWith("#2b6fe0");
    expect(screen.getByLabelText("Hexadecimal")).toHaveValue("#2b6fe0");
  });

  it("hex inválido mostra erro e não chama onChange; válido normaliza", async () => {
    const onChange = vi.fn();
    render(<Host onChange={onChange} />);
    const campo = screen.getByLabelText("Hexadecimal");
    await userEvent.clear(campo);
    await userEvent.type(campo, "#12345");
    expect(screen.getByRole("alert")).toHaveTextContent("#RRGGBB");
    expect(campo).toHaveAttribute("aria-invalid", "true");
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.type(campo, "A");
    expect(onChange).toHaveBeenCalledWith("#12345a");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("sem #: normaliza, e cor fora da paleta deixa as amostras desmarcadas", async () => {
    const onChange = vi.fn();
    render(<Host onChange={onChange} />);
    const campo = screen.getByLabelText("Hexadecimal");
    await userEvent.clear(campo);
    await userEvent.type(campo, "336699");
    expect(onChange).toHaveBeenLastCalledWith("#336699");
    expect(screen.queryAllByRole("radio", { checked: true })).toHaveLength(0);
    expect(screen.getByTestId("color-preview")).toHaveStyle({ backgroundColor: "rgb(51, 102, 153)" });
  });

  it("desabilitado trava amostras e campo; error externo aparece", () => {
    render(<Host disabled error="Escolha uma cor." />);
    expect(screen.getByRole("radio", { name: "Rosa" })).toBeDisabled();
    expect(screen.getByLabelText("Hexadecimal")).toBeDisabled();
    expect(screen.getByRole("alert")).toHaveTextContent("Escolha uma cor.");
  });
});
