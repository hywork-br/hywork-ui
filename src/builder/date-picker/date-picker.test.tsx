import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { DatePicker } from "./index";

describe("DatePicker do portal", () => {
  it("sem withTime, é o do core: só a data", () => {
    render(<DatePicker label="Data de início" value="2026-10-12" onChange={() => undefined} />);
    expect(screen.getByLabelText("Data de início")).toHaveValue("12/10/2026");
    expect(screen.queryByLabelText(/Hora/)).toBeNull();
  });

  it("com withTime, mostra a hora ao lado e avisa a mudança", () => {
    const onTimeChange = vi.fn();
    render(
      <DatePicker label="Início" value="2026-10-12" onChange={() => undefined} withTime time="09:30" onTimeChange={onTimeChange} />,
    );
    const hora = screen.getByLabelText("Hora: Início");
    expect(hora).toHaveValue("09:30");
    fireEvent.change(hora, { target: { value: "14:05" } });
    expect(onTimeChange).toHaveBeenCalledWith("14:05");
    fireEvent.change(hora, { target: { value: "" } });
    expect(onTimeChange).toHaveBeenLastCalledWith(null);
  });

  it("a data continua digitável com a hora ligada", () => {
    const onChange = vi.fn();
    render(<DatePicker label="Início" value={null} onChange={onChange} withTime />);
    fireEvent.change(screen.getByLabelText("Início"), { target: { value: "12102026" } });
    expect(onChange).toHaveBeenCalledWith("2026-10-12");
  });

  it("desabilitado, desabilita a hora também", () => {
    render(<DatePicker label="Início" value={null} onChange={() => undefined} withTime disabled />);
    expect(screen.getByLabelText("Hora: Início")).toBeDisabled();
  });
});
