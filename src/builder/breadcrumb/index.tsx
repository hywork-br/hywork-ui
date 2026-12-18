import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { ChevronLeft } from "lucide-react";

import { cn } from "../../lib/cn";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink as CoreBreadcrumbLink,
  BreadcrumbList as CoreBreadcrumbList,
  BreadcrumbPage as CoreBreadcrumbPage,
  BreadcrumbSeparator,
} from "../../core/breadcrumb";

/**
 * Trilha de navegação do portal (HCK-137, Trilha de navegação · D): seta redonda
 * para voltar e os níveis em cinza-azulado, o último em negrito mais escuro.
 * Mesmas partes do core; o link funciona com `asChild` (Link do Next). A seta é a
 * única parte nova: `BreadcrumbBack`, o primeiro item da lista.
 */
const BreadcrumbList = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<"ol">>(
  ({ className, ...props }, ref) => (
    <CoreBreadcrumbList ref={ref} className={cn("min-w-0 text-sm font-semibold text-slate-400", className)} {...props} />
  ),
);
BreadcrumbList.displayName = "BreadcrumbList";

const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, React.ComponentPropsWithoutRef<"a"> & { asChild?: boolean }>(
  ({ className, ...props }, ref) => (
    <CoreBreadcrumbLink ref={ref} className={cn("hover:text-slate-700", className)} {...props} />
  ),
);
BreadcrumbLink.displayName = "BreadcrumbLink";

const BreadcrumbPage = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<"span">>(
  ({ className, ...props }, ref) => (
    <CoreBreadcrumbPage ref={ref} className={cn("truncate font-bold text-slate-700", className)} {...props} />
  ),
);
BreadcrumbPage.displayName = "BreadcrumbPage";

export interface BreadcrumbBackProps extends React.ComponentPropsWithoutRef<"a"> {
  asChild?: boolean;
  /** Nome acessível da seta. */
  label?: string;
}

/** Seta redonda para o nível anterior. Com `asChild`, a seta entra dentro do `Link` que você passa. */
const BreadcrumbBack = React.forwardRef<HTMLAnchorElement, BreadcrumbBackProps>(
  ({ asChild, label = "Voltar", className, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "a";
    return (
      <BreadcrumbItem>
        <Comp
          ref={ref}
          className={cn(
            "rounded-full p-1 text-slate-500 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink motion-reduce:!transition-none",
            className,
          )}
          {...props}
        >
          <Slottable>{children}</Slottable>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          <span className="sr-only">{label}</span>
        </Comp>
      </BreadcrumbItem>
    );
  },
);
BreadcrumbBack.displayName = "BreadcrumbBack";

export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, BreadcrumbBack };
