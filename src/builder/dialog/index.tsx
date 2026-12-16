"use client";

import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "../../lib/cn";
import {
  DialogContent as CoreDialogContent,
  DialogDescription as CoreDialogDescription,
  DialogFooter as CoreDialogFooter,
  DialogHeader as CoreDialogHeader,
  DialogTitle as CoreDialogTitle,
} from "../../core/dialog";

/**
 * Janela do portal (HCK-137, escolha da PO "E" + decisão do Rick, 16/12/2026).
 *
 * Mesma API do `Dialog` do core. Duas formas, o mesmo estilo (cantos 8 do portal, sem borda,
 * título 20 semibold, texto cinza):
 *  - padrão: formulário e conteúdo; alinhada à esquerda, rolagem por dentro.
 *  - `compact`: aviso ou confirmação curta; pequena, ícone no centro (`DialogIcon`)
 *    e botão de largura total.
 */
const CompactContext = React.createContext(false);

const DialogContent = React.forwardRef<
  React.ElementRef<typeof CoreDialogContent>,
  React.ComponentPropsWithoutRef<typeof CoreDialogContent> & { compact?: boolean }
>(({ className, compact = false, showCloseButton, children, ...props }, ref) => (
  <CoreDialogContent
    ref={ref}
    // O X some na forma curta: a amostra fecha pelo botão.
    showCloseButton={showCloseButton ?? !compact}
    className={cn("max-w-lg rounded-md border-0 sm:rounded-md", compact && "max-w-md", className)}
    {...props}
  >
    <CompactContext.Provider value={compact}>{children}</CompactContext.Provider>
  </CoreDialogContent>
));
DialogContent.displayName = "DialogContent";

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  const compact = React.useContext(CompactContext);
  return (
    <CoreDialogHeader
      className={cn(compact ? "space-y-2 text-center sm:text-center" : "text-left sm:text-left", className)}
      {...props}
    />
  );
};
DialogHeader.displayName = "DialogHeader";

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  const compact = React.useContext(CompactContext);
  return (
    <CoreDialogFooter
      className={cn(compact && "items-stretch sm:flex-col-reverse sm:items-stretch sm:justify-end [&>*]:w-full", className)}
      {...props}
    />
  );
};
DialogFooter.displayName = "DialogFooter";

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof CoreDialogTitle>,
  React.ComponentPropsWithoutRef<typeof CoreDialogTitle>
>(({ className, ...props }, ref) => (
  <CoreDialogTitle ref={ref} className={cn("text-xl leading-snug tracking-normal", className)} {...props} />
));
DialogTitle.displayName = "DialogTitle";

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof CoreDialogDescription>,
  React.ComponentPropsWithoutRef<typeof CoreDialogDescription>
>(({ className, ...props }, ref) => {
  const compact = React.useContext(CompactContext);
  return (
    <CoreDialogDescription
      ref={ref}
      className={cn("text-gray-600", compact && "text-base", className)}
      {...props}
    />
  );
});
DialogDescription.displayName = "DialogDescription";

// Tons de estado: ficam fixos, não seguem a cor do cliente.
const dialogIconVariants = cva("mx-auto flex h-12 w-12 items-center justify-center rounded-full [&>svg]:h-6 [&>svg]:w-6", {
  variants: {
    tone: {
      error: "bg-red-100 text-red-600",
      success: "bg-emerald-100 text-emerald-600",
      warning: "bg-yellow-100 text-yellow-600",
      info: "bg-blue-100 text-blue-600",
    },
  },
  defaultVariants: { tone: "error" },
});

export interface DialogIconProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "error" | "success" | "warning" | "info";
}

/** Círculo com o ícone no centro, para a forma `compact`. Passe o ícone como filho. */
const DialogIcon = ({ className, tone, children, ...props }: DialogIconProps) => (
  <div aria-hidden="true" className={cn(dialogIconVariants({ tone }), className)} {...props}>
    {children}
  </div>
);
DialogIcon.displayName = "DialogIcon";

export { DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription, DialogIcon };
