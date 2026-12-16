import * as React from "react";

import { cn } from "../../lib/cn";
import { Alert as CoreAlert, AlertDescription, AlertTitle } from "../../core/alert";

/**
 * Aviso na tela do portal (HCK-137, escolha da PO "B": caixas claras, um tom por tipo).
 * Mesma API do `Alert` do core (variantes e `action`); só troca o tom: fundo -50,
 * borda -200 e texto escuro do mesmo matiz, cantos 8px. Cores de estado, fixas.
 * `warning` usa o amarelo da paleta (a amostra tinha âmbar e laranja, fora dela).
 */
const tone = {
  default: "",
  destructive: "border-red-200 bg-red-50 text-red-700 [&>svg]:text-red-700",
  error: "border-red-200 bg-red-50 text-red-700 [&>svg]:text-red-700",
  warning: "border-yellow-200 bg-yellow-50 text-yellow-800 [&>svg]:text-yellow-800",
  success: "border-emerald-200 bg-emerald-50 text-emerald-800 [&>svg]:text-emerald-700",
  info: "border-blue-200 bg-blue-50 text-blue-800 [&>svg]:text-blue-700",
} as const;

const Alert = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<typeof CoreAlert>>(
  ({ className, variant, ...props }, ref) => (
    <CoreAlert ref={ref} variant={variant} className={cn("rounded-md", tone[variant ?? "default"], className)} {...props} />
  ),
);
Alert.displayName = "Alert";

export { Alert, AlertTitle, AlertDescription };
