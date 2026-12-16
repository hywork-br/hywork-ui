"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import {
  Accordion,
  AccordionContent as CoreAccordionContent,
  AccordionItem as CoreAccordionItem,
  AccordionTrigger as CoreAccordionTrigger,
} from "../../core/accordion";

/**
 * Acordeão do portal (HCK-137, escolha da PO "B": bloco com cabeçalho cinza).
 * Mesma API do core; cada item é um bloco com borda e cantos 12px.
 */
const AccordionItem = React.forwardRef<
  React.ElementRef<typeof CoreAccordionItem>,
  React.ComponentPropsWithoutRef<typeof CoreAccordionItem>
>(({ className, ...props }, ref) => (
  <CoreAccordionItem
    ref={ref}
    className={cn("mt-3 overflow-hidden rounded-lg border border-border/70 bg-background first:mt-0", className)}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof CoreAccordionTrigger>,
  React.ComponentPropsWithoutRef<typeof CoreAccordionTrigger>
>(({ className, ...props }, ref) => (
  <CoreAccordionTrigger
    ref={ref}
    className={cn(
      "gap-3 bg-muted/40 px-4 py-4 font-semibold leading-tight text-foreground hover:bg-muted/50 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
      className,
    )}
    {...props}
  />
));
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof CoreAccordionContent>,
  React.ComponentPropsWithoutRef<typeof CoreAccordionContent>
>(({ className, ...props }, ref) => (
  <CoreAccordionContent ref={ref} className={cn("p-3 text-muted-foreground", className)} {...props} />
));
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
