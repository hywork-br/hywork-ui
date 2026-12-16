import * as React from "react";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import { Skeleton } from "./index";

describe("Skeleton do portal", () => {
  it("é um bloco claro com borda que pulsa e respeita movimento reduzido", () => {
    const { container } = render(<Skeleton className="h-24" />);
    expect(container.firstElementChild).toHaveClass(
      "h-24", "animate-pulse", "motion-reduce:!animate-none", "rounded-lg", "border", "border-hw-skeleton-border", "bg-slate-50",
    );
    expect(container.firstElementChild).not.toHaveClass("bg-hw-skeleton");
  });

  it("repassa atributos", () => {
    const { container } = render(<Skeleton data-testid="bloco" aria-hidden="true" />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });
});
