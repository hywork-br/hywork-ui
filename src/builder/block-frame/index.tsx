import * as React from "react";

import { cn } from "../../lib/cn";
import { Card } from "../../core/card";

/**
 * Moldura do bloco do construtor (PO, HCK-137, opção A): fundo branco, canto de
 * 8, sem borda, sem sombra, respiro de 24. Embrulha o `Card` do core. Fundo,
 * borda, raio, sombra e respiro são do administrador: `className` e `style`
 * (que vence) chegam à raiz.
 */
export interface BlockFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Hoje as duas são a opção A da 137, que a PO também escolheu para os elementos do construtor
   * (HCK-888, 68376): branco, canto 8, sem borda, sem sombra, respiro 24. A prop fica para separar de novo.
   */
  variant?: "portal" | "element";
}

const BlockFrame = React.forwardRef<HTMLDivElement, BlockFrameProps>(
  ({ variant: _variant, className, ...props }, ref) => (
    <Card ref={ref} className={cn("w-full rounded-[var(--hw-shape-radius,8px)] border-0 bg-white p-6 shadow-none", className)} {...props} />
  ),
);
BlockFrame.displayName = "BlockFrame";

export { BlockFrame };
