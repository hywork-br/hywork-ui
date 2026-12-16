"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import type { PageTitleProps } from "../../platform/page-title";

/**
 * Título da página do portal (HCK-137, Título da página · D): 24px, com uma
 * linha embaixo. Mesma API do `PageTitle` da plataforma; as ações ficam à direita
 * a partir de `lg` e descem para baixo do título em tela menor.
 */
const PageTitle = React.forwardRef<HTMLDivElement, PageTitleProps>(
  ({ title, description, actions, as: Heading = "h1", className, ...props }, ref) => (
    <div ref={ref} className={cn("mb-6 border-b border-slate-100 pb-5", className)} {...props}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <Heading className="text-2xl font-bold tracking-normal text-slate-900">{title}</Heading>
          {description && <p className="mt-1 text-sm font-medium text-slate-500">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  ),
);
PageTitle.displayName = "PageTitle";

export { PageTitle };
export type { PageTitleProps };
