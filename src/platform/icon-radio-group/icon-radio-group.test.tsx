import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { IconRadioGroup } from "./index";

const options = [
  { value: "a", label: "Megafone", icon: <svg /> },
  { value: "b", label: "Estrela", icon: <svg /> },
];

describe("IconRadioGroup", () => {
  it("radios com nome acessível, grupo rotulado e o valor atual marcado", () => {
    render(<IconRadioGroup value="b" onChange={() => {}} options={options} label="Ícone" />);
    expect(screen.getByRole("radiogroup", { name: "Ícone" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Estrela" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Megafone" })).not.toBeChecked();
  });

  it("clicar e usar as setas escolhem", async () => {
    const onChange = vi.fn();
    render(<IconRadioGroup value="a" onChange={onChange} options={options} />);
    await userEvent.click(screen.getByRole("radio", { name: "Estrela" }));
    expect(onChange).toHaveBeenCalledWith("b");
    onChange.mockClear();
    screen.getByRole("radio", { name: "Megafone" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onChange).toHaveBeenCalledWith("b");
  });

  it("o foco mostra o nome no tooltip", async () => {
    render(<IconRadioGroup value="a" onChange={() => {}} options={options} />);
    await userEvent.tab();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Megafone");
  });

  it("desabilitado não escolhe", async () => {
    const onChange = vi.fn();
    render(<IconRadioGroup value="a" onChange={onChange} options={options} disabled />);
    await userEvent.click(screen.getByRole("radio", { name: "Estrela" }));
    expect(onChange).not.toHaveBeenCalled();
  });
});
