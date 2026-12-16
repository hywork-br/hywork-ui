"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import type { ErrorStateProps } from "../../platform/error-state";

/**
 * Falha ao carregar do portal (HCK-137, Falha ao carregar · F): ícone num
 * quadrado rosa de vidro, título cinza e botão de contorno arredondado. Mesma API
 * do `ErrorState` da plataforma; o `action` recebe o botão de "Tentar novamente"
 * e ele ganha a medida da amostra (36px, canto `xl`, texto pequeno).
 * O apoio em cinza claro a 80% é o da amostra (contraste abaixo de 4,5:1).
 */
const ErrorState = React.forwardRef<HTMLDivElement, ErrorStateProps>(
  ({ title, description, icon, action, className, ...props }, ref) => (
    <div ref={ref} role="alert" className={cn("p-16 text-center", className)} {...props}>
      <div className="flex flex-col items-center gap-4">
        {icon && (
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-red-100/40 bg-red-50/60 text-red-400 shadow-[0_4px_12px_rgb(var(--hw-error-glow)/0.08)] backdrop-blur-sm [&>svg]:h-5 [&>svg]:w-5"
            aria-hidden="true"
          >
            {icon}
          </div>
        )}
        <div>
          <p className="text-sm font-semibold text-gray-700">{title}</p>
          {description && <p className="mt-1 text-xs text-gray-400/80">{description}</p>}
        </div>
        {action && <div className="mt-1 [&_button]:h-9 [&_button]:rounded-xl [&_button]:px-3 [&_button]:text-xs">{action}</div>}
      </div>
    </div>
  ),
);
ErrorState.displayName = "ErrorState";

export { ErrorState };
export type { ErrorStateProps };
