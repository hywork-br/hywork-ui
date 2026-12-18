"use client";

import * as React from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";

import { cn } from "../../lib/cn";
import { buttonVariants, type ButtonProps } from "../button";

/**
 * Confirmar exclusão (HCK-137): o `AlertDialog` do core como está (escolha "Platform").
 * Só os dois botões trocam: o core desenha com o `buttonVariants` dele, e no portal o
 * botão é o do portal (`../button`). Mesma API do core, mais `variant` na ação:
 * `<AlertDialogAction variant="destructive">` dá o vermelho fechado sem sobra do primário
 * (passar a classe por cima do core deixava o estado pressionado no tom do cliente).
 */
const AlertDialogAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Action>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action> & Pick<ButtonProps, "variant">
>(({ className, variant, ...props }, ref) => (
  <AlertDialogPrimitive.Action ref={ref} className={cn(buttonVariants({ variant }), className)} {...props} />
));
AlertDialogAction.displayName = "AlertDialogAction";

const AlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Cancel
    ref={ref}
    className={cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className)}
    {...props}
  />
));
AlertDialogCancel.displayName = "AlertDialogCancel";

export { AlertDialogAction, AlertDialogCancel };
