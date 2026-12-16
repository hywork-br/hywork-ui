"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import {
  SheetContent as CoreSheetContent,
  SheetDescription as CoreSheetDescription,
  SheetTitle as CoreSheetTitle,
} from "../../core/sheet";

/**
 * Painel lateral do portal (HCK-137, escolha da PO "C": à direita, título maior).
 * Mesma API do `Sheet` do core; muda a largura (480), a divisória, a sombra e o título.
 */
export interface SheetContentProps extends React.ComponentPropsWithoutRef<typeof CoreSheetContent> {}

const SheetContent = React.forwardRef<React.ElementRef<typeof CoreSheetContent>, SheetContentProps>(({ className, side = "right", ...props }, ref) => (
  <CoreSheetContent
    ref={ref}
    side={side}
    className={cn(
      "border-gray-200 shadow-[-12px_0_32px_rgb(var(--hw-palette-slate-900)/0.12)]",
      // `min(480px,100%)` da amostra não roda no Chromium 63 da TV: w-full + 480 a partir de sm.
      (side === "right" || side === "left") && "w-full sm:w-[480px] sm:max-w-full",
      className,
    )}
    {...props}
  />
));
SheetContent.displayName = "SheetContent";

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof CoreSheetTitle>,
  React.ComponentPropsWithoutRef<typeof CoreSheetTitle>
>(({ className, ...props }, ref) => (
  <CoreSheetTitle ref={ref} className={cn("text-[22px] font-bold leading-tight text-gray-900", className)} {...props} />
));
SheetTitle.displayName = "SheetTitle";

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof CoreSheetDescription>,
  React.ComponentPropsWithoutRef<typeof CoreSheetDescription>
>(({ className, ...props }, ref) => (
  <CoreSheetDescription ref={ref} className={cn("text-slate-500", className)} {...props} />
));
SheetDescription.displayName = "SheetDescription";

export { SheetContent, SheetTitle, SheetDescription };
