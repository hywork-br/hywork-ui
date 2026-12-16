import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Sheet, SheetHeader } from "../../core/sheet";
import { SheetContent, SheetDescription, SheetTitle } from "./index";

describe("Sheet do portal", () => {
  it("abre à direita, com 480px, divisória e título maior", () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Carla Souza</SheetTitle>
            <SheetDescription>Gerente de Operações</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>,
    );
    expect(screen.getByRole("dialog")).toHaveClass("right-0", "sm:w-[480px]", "border-gray-200");
    expect(screen.getByText("Carla Souza")).toHaveClass("text-[22px]", "font-bold");
    expect(screen.getByRole("button", { name: "Fechar" })).toBeInTheDocument();
  });

  it("a tela ainda troca a largura", () => {
    render(
      <Sheet open>
        <SheetContent className="sm:w-[640px]">
          <SheetTitle>PDI</SheetTitle>
        </SheetContent>
      </Sheet>,
    );
    expect(screen.getByRole("dialog")).toHaveClass("sm:w-[640px]");
  });
});
