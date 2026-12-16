import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { LikeButton } from "./index";

describe("LikeButton", () => {
  it("mostra a contagem e avisa o clique", () => {
    const onToggle = vi.fn();
    render(<LikeButton count={12} onToggle={onToggle} />);
    const b = screen.getByRole("button", { name: "Curtir" });
    expect(b).toHaveTextContent("12");
    expect(b).toHaveAttribute("aria-pressed", "false");
    expect(b.className).toContain("bg-black/50");
    fireEvent.click(b);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it("curtido: pressionado, coração cheio, nome Descurtir", () => {
    render(<LikeButton liked count={13} onToggle={() => {}} />);
    const b = screen.getByRole("button", { name: "Descurtir" });
    expect(b).toHaveAttribute("aria-pressed", "true");
    expect(b.querySelector("svg")?.getAttribute("class")).toContain("fill-red-500");
  });

  it("sem count, só o coração; aria-label troca o nome", () => {
    render(<LikeButton aria-label="Gostei" onToggle={() => {}} />);
    expect(screen.getByRole("button", { name: "Gostei" })).toHaveTextContent("");
  });
});
