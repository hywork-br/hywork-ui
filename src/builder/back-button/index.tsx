import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { ArrowLeft } from "lucide-react";

import { cn } from "../../lib/cn";

export interface BackButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Usa o filho como elemento (`Link` do Next, `a`), mantendo a seta e o texto. */
  asChild?: boolean;
}

/**
 * Voltar do portal (HCK-137, Voltar · E): texto escuro em negrito com seta, e
 * sublinhado ao passar o mouse. O texto é o filho (padrão "Voltar"). Com `asChild`
 * vira o link que você passa, como o `Button` do core:
 * `<BackButton asChild><Link href="/albuns">Voltar</Link></BackButton>`.
 */
const BackButton = React.forwardRef<HTMLButtonElement, BackButtonProps>(
  ({ asChild, className, children = "Voltar", type, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        className={cn(
          "inline-flex items-center gap-1 rounded text-sm font-semibold text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          className,
        )}
        {...props}
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        <Slottable>{children}</Slottable>
      </Comp>
    );
  },
);
BackButton.displayName = "BackButton";

export { BackButton };
