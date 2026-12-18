"use client";

import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { cva, type VariantProps } from "class-variance-authority";
import { CheckCircle2, XCircle } from "lucide-react";

import { cn } from "../../lib/cn";
import {
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport as CoreToastViewport,
  useToast,
} from "../../core/toast";

/**
 * Aviso rápido do portal (HCK-137, escolha da PO "A": cartão menor, uma linha, com ícone).
 * Mesma API do `Toast`/`Toaster`/`useToast` do core. Os dois tipos do core ganham ícone:
 * `default` = confirmação (check verde), `destructive` = erro (X vermelho). O cartão é
 * branco nos dois: o fundo vermelho cheio do erro sai de uso.
 */
const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center gap-1.5 overflow-hidden rounded-md border border-gray-200 bg-background p-4 pr-8 text-[13px] text-gray-900 shadow-lg transition-all motion-reduce:!transition-none data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out motion-reduce:!animate-none data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: { variant: { default: "", destructive: "" } },
    defaultVariants: { variant: "default" },
  },
);

type ToastVariant = NonNullable<VariantProps<typeof toastVariants>["variant"]>;

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & { variant?: ToastVariant | null }
>(({ className, variant, ...props }, ref) => (
  <ToastPrimitives.Root ref={ref} className={cn(toastVariants({ variant }), className)} {...props} />
));
Toast.displayName = ToastPrimitives.Root.displayName;

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof CoreToastViewport>,
  React.ComponentPropsWithoutRef<typeof CoreToastViewport>
>(({ className, ...props }, ref) => <CoreToastViewport ref={ref} className={cn("md:max-w-[356px]", className)} {...props} />);
ToastViewport.displayName = "ToastViewport";

function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(({ id, title, description, action, variant, ...props }) => (
        <Toast key={id} variant={variant} {...props}>
          {variant === "destructive" ? (
            <XCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-destructive" />
          ) : (
            <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-600" />
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            {title && <ToastTitle className="text-[13px] font-medium">{title}</ToastTitle>}
            {description && <ToastDescription className="text-[13px] text-gray-600 opacity-100">{description}</ToastDescription>}
          </div>
          {action}
          <ToastClose />
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  );
}

export { Toast, ToastViewport, Toaster };
