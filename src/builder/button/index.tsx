import * as React from "react";

import { Button as CoreButton, buttonVariants as coreButtonVariants } from "../../core/button";
import type { ButtonProps } from "../../core/button";
import { cn } from "../../lib/cn";

/**
 * Botão do portal (HCK-137): o do core, com o raio e o peso que a PO escolheu.
 *
 * - raio `lg` (12px) em todas as variantes e tamanhos; no `icon`, 32px com raio de 6px (`rounded`)
 *   (botão só com ícone, sem fundo);
 * - o contorno (`outline`) em negrito, com a borda clara da amostra (gray-200).
 *
 * Mesma API do core (`variant`, `size`, `asChild`): a cor de cada variante,
 * inclusive `destructive`, continua a do core.
 */
const portalClasses = ({ variant, size }: Pick<ButtonProps, "variant" | "size">) =>
  cn(size === "icon" ? "h-8 w-8 rounded" : "rounded-lg", variant === "outline" && "border-gray-200 font-semibold");

const buttonVariants = ({
  className,
  variant,
  size,
}: Pick<ButtonProps, "className" | "variant" | "size"> = {}) =>
  cn(coreButtonVariants({ variant, size }), portalClasses({ variant, size }), className);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => (
  <CoreButton ref={ref} variant={variant} size={size} className={cn(portalClasses({ variant, size }), className)} {...props} />
));
Button.displayName = "Button";

export { Button, buttonVariants };
export type { ButtonProps };
