import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Accordion } from "../../core/accordion";
import { AccordionContent, AccordionItem, AccordionTrigger } from "./index";

describe("Accordion do portal", () => {
  it("bloco com cabeçalho cinza que abre e fecha", async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="a" data-testid="item">
          <AccordionTrigger>1. Fundamentos</AccordionTrigger>
          <AccordionContent>3 aulas</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    expect(screen.getByTestId("item")).toHaveClass("rounded-lg", "border-border/70", "overflow-hidden");
    expect(screen.getByTestId("item")).not.toHaveClass("border-b");
    const gatilho = screen.getByRole("button", { name: "1. Fundamentos" });
    expect(gatilho).toHaveClass("bg-muted/40", "px-4", "py-4", "font-semibold");
    expect(screen.queryByText("3 aulas")).toBeNull();
    await user.click(gatilho);
    expect(screen.getByText("3 aulas")).toBeInTheDocument();
  });
});
