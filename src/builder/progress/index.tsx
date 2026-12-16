import * as React from "react";

import { Progress as CoreProgress } from "../../core/progress";
import { cn } from "../../lib/cn";

/**
 * Barra de progresso do portal (HCK-137, opção A): 8px, na cor do cliente
 * (`primary-ink`, que a escurece até contrastar com a trilha) sobre a trilha
 * cinza `secondary`. Mesma API do core; `tone="attention"` mantém a trilha de aviso.
 */
const Progress = React.forwardRef<React.ElementRef<typeof CoreProgress>, React.ComponentPropsWithoutRef<typeof CoreProgress>>(
  ({ className, tone, ...props }, ref) => (
    <CoreProgress ref={ref} tone={tone} className={cn(tone !== "attention" && "bg-secondary", className)} {...props} />
  ),
);
Progress.displayName = "Progress";

export { Progress };
