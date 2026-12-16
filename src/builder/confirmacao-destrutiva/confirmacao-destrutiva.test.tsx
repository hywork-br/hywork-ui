import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "../../core/alert-dialog";
import { buttonVariants } from "../../core/button";

describe("Confirmar exclusão (core/alert-dialog como está)", () => {
  it("a ação vermelha fechada vem de buttonVariants destructive, sem sobra do primário", () => {
    render(
      <AlertDialog open>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir comentário?</AlertDialogTitle>
            <AlertDialogDescription>Esta ação não pode ser desfeita.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction className={buttonVariants({ variant: "destructive" })}>Excluir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );
    const excluir = screen.getByRole("button", { name: "Excluir" });
    expect(excluir).toHaveClass("bg-destructive", "text-destructive-foreground");
    expect(excluir).not.toHaveClass("bg-primary");
    expect(screen.getByRole("button", { name: "Cancelar" })).toHaveClass("border", "bg-background");
  });
});
