import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";

import { AnswerOptions } from "./index";

const options = [
  { value: "a", label: "12h, no almoço" },
  { value: "b", label: "16h, com happy hour" },
];

describe("AnswerOptions", () => {
  it("escolha única: o texto da linha marca a opção", async () => {
    const onToggle = vi.fn();
    const { container } = render(<AnswerOptions aria-label="Horário" options={options} value={["a"]} onToggle={onToggle} />);
    expect(screen.getByRole("radiogroup", { name: "Horário" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "12h, no almoço" })).toBeChecked();
    await userEvent.click(screen.getByText("16h, com happy hour"));
    expect(onToggle).toHaveBeenCalledExactlyOnceWith("b");
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  });

  it("múltipla: marcar e desmarcar avisam o valor, e quem usa decide", async () => {
    const onToggle = vi.fn();
    render(<AnswerOptions aria-label="Horário" type="multiple" options={options} value={["a"]} onToggle={onToggle} />);
    await userEvent.click(screen.getByRole("checkbox", { name: "12h, no almoço" }));
    await userEvent.click(screen.getByRole("checkbox", { name: "16h, com happy hour" }));
    expect(onToggle.mock.calls).toEqual([["a"], ["b"]]);
  });

  it("desabilitada não marca", async () => {
    const onToggle = vi.fn();
    render(<AnswerOptions aria-label="Horário" options={options} onToggle={onToggle} disabled />);
    await userEvent.click(screen.getByText("16h, com happy hour"));
    expect(onToggle).not.toHaveBeenCalled();
  });

  it("a prévia só desenha: sem controle, sem foco", () => {
    render(<AnswerOptions aria-label="Horário" options={options} preview />);
    expect(screen.queryByRole("radio")).toBeNull();
    expect(screen.getByText("12h, no almoço")).toBeInTheDocument();
  });

  it("a imagem amplia sem marcar a opção", async () => {
    const onToggle = vi.fn();
    const onImageClick = vi.fn();
    const comFoto = [{ ...options[0]!, imageUrl: "/a.png", imageLabel: "Ampliar imagem: 12h" }];
    render(<AnswerOptions aria-label="Horário" options={comFoto} onToggle={onToggle} onImageClick={onImageClick} />);
    await userEvent.click(screen.getByRole("button", { name: "Ampliar imagem: 12h" }));
    expect(onImageClick).toHaveBeenCalledWith(comFoto[0]);
    expect(onToggle).not.toHaveBeenCalled();
  });
});
