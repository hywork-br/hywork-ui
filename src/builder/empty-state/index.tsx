"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import type { EmptyStateProps } from "../../platform/empty-state";

/**
 * Estado vazio do portal (HCK-137, Estado vazio · D): caixa com borda e ícone
 * apagado dentro de um círculo. Mesma API do `EmptyState` da plataforma.
 * O texto de apoio em `slate-400` é o da amostra (contraste abaixo de 4,5:1).
 */
const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ title, description, icon, action, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex min-h-[190px] items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center",
        className,
      )}
      {...props}
    >
      <div className="max-w-sm">
        {icon && (
          <span
            className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-slate-50 text-slate-300 [&>svg]:h-5 [&>svg]:w-5"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
        <p className={cn("text-sm font-bold text-slate-800", icon && "mt-4")}>{title}</p>
        {description && (
          <p className="mx-auto mt-1 max-w-[280px] text-xs font-medium leading-5 text-slate-400">{description}</p>
        )}
        {action && <div className="mt-5">{action}</div>}
      </div>
    </div>
  ),
);
EmptyState.displayName = "EmptyState";

export { EmptyState };
export type { EmptyStateProps };
