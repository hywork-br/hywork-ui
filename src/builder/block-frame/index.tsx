import * as React from "react";

import { cn } from "../../lib/cn";
import { Card } from "../../core/card";

/**
 * Moldura do bloco do construtor (PO, HCK-137, opção A): fundo branco, canto de
 * 8, sem borda, sem sombra, respiro de 24. Embrulha o `Card` do core. Fundo,
 * borda, raio, sombra e respiro são do administrador: `className` e `style`
 * (que vence) chegam à raiz.
 */
const BlockFrame = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <Card ref={ref} className={cn("w-full rounded-md border-0 bg-white p-6 shadow-none", className)} {...props} />
  ),
);
BlockFrame.displayName = "BlockFrame";

export { BlockFrame };
