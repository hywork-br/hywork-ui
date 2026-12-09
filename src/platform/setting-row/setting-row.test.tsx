import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { SettingRow, SettingRowList } from "./index";

const base = { title: "Agenda", switchLabel: "Usar agenda", checked: false, onCheckedChange: vi.fn() };
const renderRow = (props: Partial<React.ComponentProps<typeof SettingRow>> = {}) =>
  render(
    <SettingRowList data-testid="lista">
      <SettingRow {...base} {...props} />
    </SettingRowList>,
  );

describe("SettingRow", () => {
  it("renderiza lista, título, selo, descrição e ação", () => {
    renderRow({ icon: <svg data-testid="ico" />, badge: <b>Indexado</b>, description: "Detalhe", action: <button>Escolher</button>, "data-testid": "linha" });
    expect(screen.getByTestId("lista").tagName).toBe("UL");
    expect(screen.getByTestId("linha").tagName).toBe("LI");
    for (const t of ["Agenda", "Indexado", "Detalhe"]) expect(screen.getByText(t)).toBeInTheDocument();
    expect(screen.getByTestId("ico")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Escolher" })).toBeInTheDocument();
  });

  it("o switch reflete checked, tem o aria-label e dispara onCheckedChange", async () => {
    const onCheckedChange = vi.fn();
    renderRow({ onCheckedChange });
    const sw = screen.getByRole("switch", { name: "Usar agenda" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    await userEvent.click(sw);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("desabilitado: switch travado, título esmaecido e selo legível", async () => {
    const onCheckedChange = vi.fn();
    renderRow({ disabled: true, onCheckedChange, badge: <b data-testid="selo">Módulo não contratado</b> });
    const sw = screen.getByRole("switch");
    expect(sw).toBeDisabled();
    await userEvent.click(sw);
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(screen.getByText("Agenda")).toHaveClass("opacity-50");
    expect(screen.getByTestId("selo").closest(".opacity-50")).toBeNull();
  });

  it("sem ícone não deixa o quadrado vazio", () => {
    const { container } = renderRow();
    expect(container.querySelector(".bg-primary-50")).toBeNull();
  });
});
