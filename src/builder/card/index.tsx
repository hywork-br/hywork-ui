import * as React from "react";

import { cn } from "../../lib/cn";
import { Card as CoreCard, CardContent as CoreCardContent } from "../../core/card";

/**
 * Moldura do card no portal (PO, HCK-137, opção C): canto de 16 (rounded-xl na escala do DS), sem borda,
 * sombra leve. Mesma API do `Card` do core; `CardHeader`, `CardTitle`,
 * `CardDescription` e `CardFooter` são os do core.
 */
const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <CoreCard ref={ref} className={cn("rounded-xl border-0 shadow-sm", className)} {...props} />
  ),
);
Card.displayName = "Card";

/** Respiro de 24 em volta (o do core tira o de cima). */
const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <CoreCardContent ref={ref} className={cn("relative p-6", className)} {...props} />,
);
CardContent.displayName = "CardContent";

export { Card, CardContent };
