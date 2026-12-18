import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { standardProps } from "../block-element/standard";
import { IconList } from "./index";

const base = standardProps("IconList");
const materials = {
  ...base,
  model: "materials",
  items: [
    { title: "Manual", description: "PDF", buttonLabel: "Baixar manual", buttonHref: "/m.pdf", buttonIcon: "download" },
    { title: "Sem descrição" },
  ],
};

describe("IconList", () => {
  it("[US07-1] chega como Lista simples, com 3 itens e o check na cor principal", () => {
    const { container } = render(<IconList {...base} accentColor="#ff0000" />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(container.querySelector("li svg")?.parentElement).toHaveStyle({ color: "#ff0000" });
  });

  it("[US07-2] o botão com arquivo baixa ao clicar (atributo download)", () => {
    render(<IconList {...materials} />);
    expect(screen.getByRole("link", { name: "Baixar manual" })).toHaveAttribute("download");
  });

  it("[US07-3] item sem descrição alinha o título ao centro do ícone", () => {
    render(<IconList {...materials} />);
    expect(screen.getByText("Sem descrição").closest("li")).toHaveClass("sm:items-center");
    expect(screen.getByText("Sem descrição").closest("li")).not.toHaveClass("items-start");
  });

  it("[US07-4] no celular o botão desce para baixo do texto", () => {
    render(<IconList {...materials} />);
    expect(screen.getAllByRole("listitem")[0]).toHaveClass("flex-col", "sm:flex-row");
  });

  it("a descrição só existe no modelo de materiais", () => {
    const { rerender } = render(<IconList {...materials} />);
    expect(screen.getByText("PDF")).toBeInTheDocument();
    rerender(<IconList {...materials} model="simple" />);
    expect(screen.queryByText("PDF")).toBeNull();
  });
});
