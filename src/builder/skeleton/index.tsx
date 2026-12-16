import * as React from "react";

import { Skeleton as CoreSkeleton } from "../../core/skeleton";
import { cn } from "../../lib/cn";

/**
 * Carregamento do portal (HCK-137, Carregamento · B): blocos bem claros, com
 * borda fina, que pulsam. Mesma API do `Skeleton` do core; a altura e a largura
 * vêm de quem usa (`className="h-24"`).
 */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <CoreSkeleton className={cn("rounded-lg border border-hw-skeleton-border bg-slate-50", className)} {...props} />;
}

export { Skeleton };
