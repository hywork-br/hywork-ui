import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { PageTitle } from "./index";

describe("PageTitle do portal", () => {
  it("é um h1 de 24px com a linha embaixo", () => {
    const { container } = render(<PageTitle title="Documentos" description="Consulte e aceite os documentos." />);
    expect(container.firstElementChild).toHaveClass("mb-6", "border-b", "border-slate-100", "pb-5");
    expect(screen.getByRole("heading", { level: 1, name: "Documentos" })).toHaveClass("text-2xl", "font-bold", "tracking-normal", "text-slate-900");
    expect(screen.getByText("Consulte e aceite os documentos.")).toHaveClass("mt-1", "text-sm", "font-medium", "text-slate-500");
  });

  it("aceita h2 quando a página já tem um h1", () => {
    render(<PageTitle title="Documentos" as="h2" />);
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
  });

  it("mostra as ações", () => {
    render(<PageTitle title="Documentos" actions={<button>Novo</button>} />);
    expect(screen.getByRole("button", { name: "Novo" })).toBeInTheDocument();
  });
});
