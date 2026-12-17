import * as React from "react";

import { cn } from "../../lib/cn";
import { Card } from "../../core/card";
import { BLOCK_TOKENS } from "../../blocks/index";

/**
 * Moldura do bloco do construtor (PO, HCK-137, opção A): fundo branco, canto de
 * 8, sem borda, sem sombra, respiro de 24. Embrulha o `Card` do core. Fundo,
 * borda, raio, sombra e respiro são do administrador: `className` e `style`
 * (que vence) chegam à raiz.
 */
export interface BlockFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * `portal` (padrão): a moldura das telas do portal (HCK-137).
   * `element`: a moldura dos elementos do construtor, só pelos BLOCK_TOKENS: fundo transparente, borda 1px
   * cinza claro, canto 8, sem sombra, respiro 24 (HCK-888).
   */
  variant?: "portal" | "element";
}

const BlockFrame = React.forwardRef<HTMLDivElement, BlockFrameProps>(
  ({ variant = "portal", className, style, ...props }, ref) =>
    variant === "element" ? (
      <Card
        ref={ref}
        className={cn("w-full", className)}
        style={{
          backgroundColor: BLOCK_TOKENS.background.block,
          border: `${BLOCK_TOKENS.border.width}px solid ${BLOCK_TOKENS.border.color}`,
          borderRadius: BLOCK_TOKENS.radius.card,
          boxShadow: BLOCK_TOKENS.shadow,
          padding: BLOCK_TOKENS.spacing.framedPadding,
          ...style,
        }}
        {...props}
      />
    ) : (
      <Card ref={ref} className={cn("w-full rounded-md border-0 bg-white p-6 shadow-none", className)} style={style} {...props} />
    ),
);
BlockFrame.displayName = "BlockFrame";

export { BlockFrame };
