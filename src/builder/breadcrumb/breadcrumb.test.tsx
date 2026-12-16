import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import {
  Breadcrumb,
  BreadcrumbBack,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./index";

const trilha = (
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbBack href="/albuns" />
      <BreadcrumbItem>
        <BreadcrumbLink href="/albuns">Álbuns</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Confraternização 2026</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

describe("Breadcrumb do portal", () => {
  it("é a navegação em lista, com a página atual marcada", () => {
    render(trilha);
    expect(screen.getByRole("navigation", { name: "breadcrumb" })).toBeInTheDocument();
    expect(screen.getByText("Confraternização 2026")).toHaveAttribute("aria-current", "page");
  });

  it("níveis em cinza-azulado e o último em negrito mais escuro", () => {
    render(trilha);
    expect(screen.getByRole("list")).toHaveClass("gap-2", "text-sm", "font-semibold", "text-slate-400");
    expect(screen.getByRole("link", { name: "Álbuns" })).toHaveClass("hover:text-slate-700");
    expect(screen.getByText("Confraternização 2026")).toHaveClass("font-bold", "text-slate-700");
  });

  it("a seta redonda é um link com nome acessível", () => {
    render(trilha);
    const seta = screen.getByRole("link", { name: "Voltar" });
    expect(seta).toHaveClass("rounded-full", "p-1", "text-slate-500", "hover:bg-slate-100");
    expect(seta).toHaveAttribute("href", "/albuns");
  });

  it("funciona por asChild com outro link, e o nome é trocável", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbBack asChild label="Voltar para álbuns">
            <a href="/albuns" data-testid="next-link" />
          </BreadcrumbBack>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    const link = screen.getByTestId("next-link");
    expect(link).toHaveClass("rounded-full");
    expect(link.querySelector("svg")).not.toBeNull();
    expect(screen.getByRole("link", { name: "Voltar para álbuns" })).toBe(link);
  });
});
