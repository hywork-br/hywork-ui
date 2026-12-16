import * as React from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "../../lib/cn";
import type { PartProps } from "../_shared/parts";

type Part = "root" | "title" | "description" | "action";

export interface BlockHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title">, PartProps<Part> {
  title: React.ReactNode;
  /** Linha de apoio sob o título ("3 itens, 1 atrasado"). */
  description?: React.ReactNode;
  /** Texto do link com seta ("Ver todas"). Sem ele, não há link. */
  actionLabel?: string;
  /** Com `href` o link é uma âncora; só com `onAction`, um botão. */
  href?: string;
  /** Do link, quando o administrador escolhe abrir em outra aba. */
  target?: React.HTMLAttributeAnchorTarget;
  onAction?: () => void;
  /** Botão, dica ou outro controle à direita, no lugar do link. */
  action?: React.ReactNode;
}

/** Cabeçalho do bloco (PO, HCK-137, opção C): título de 20, linha de apoio e link com seta. */
const BlockHeader = React.forwardRef<HTMLElement, BlockHeaderProps>(
  ({ title, description, actionLabel, href, target, onAction, action, classNames, styles, className, style, ...props }, ref) => {
    const actionClass = cn(
      "inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold text-primary-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      classNames?.action,
    );
    const inner = (
      <>
        {actionLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </>
    );
    return (
      <header
        ref={ref}
        className={cn("flex items-center justify-between gap-3", className, classNames?.root)}
        style={{ ...style, ...styles?.root }}
        {...props}
      >
        <div className="min-w-0">
          <h2 className={cn("text-xl font-bold tracking-tight", classNames?.title)} style={styles?.title}>
            {title}
          </h2>
          {description && (
            <p className={cn("mt-0.5 text-muted-foreground", classNames?.description)} style={styles?.description}>
              {description}
            </p>
          )}
        </div>
        {action}
        {!action && actionLabel &&
          (href ? (
            <a
              href={href}
              target={target}
              rel={target === "_blank" ? "noopener noreferrer" : undefined}
              onClick={onAction}
              className={actionClass}
              style={styles?.action}
            >
              {inner}
            </a>
          ) : (
            <button type="button" onClick={onAction} className={actionClass} style={styles?.action}>
              {inner}
            </button>
          ))}
      </header>
    );
  },
);
BlockHeader.displayName = "BlockHeader";

export { BlockHeader };
