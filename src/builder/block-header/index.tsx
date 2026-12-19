import * as React from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "../../lib/cn";
import { BLOCK_TOKENS, THEME_TEXT, withAlpha } from "../../blocks/index";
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
  /**
   * `portal` (padrão): o cabeçalho das telas do portal, título de 20 em h2 (HCK-137).
   * `element`: o cabeçalho dos elementos do construtor, h3 pelos BLOCK_TOKENS (HCK-888, R3).
   */
  variant?: "portal" | "element";
  /** Título com a classe de estilo de texto do tema (`classNames.title`): sem tipografia inline de padrão. */
  themed?: boolean;
}

/** Cabeçalho do bloco (PO, HCK-137, opção C): título de 20, linha de apoio e link com seta. */
const BlockHeader = React.forwardRef<HTMLElement, BlockHeaderProps>(
  ({ title, description, variant = "portal", themed, actionLabel, href, target, onAction, action, classNames, styles, className, style, ...props }, ref) => {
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
    const element = variant === "element";
    const { title: titleType, subtitle } = BLOCK_TOKENS.typography;
    const Title = element ? "h3" : "h2";
    const titleStyle: React.CSSProperties | undefined = element
      ? themed ? {} : { color: THEME_TEXT, fontSize: titleType.fontSize, fontWeight: titleType.fontWeight, lineHeight: titleType.lineHeight }
      : undefined;
    const descriptionStyle: React.CSSProperties | undefined = element
      ? { color: withAlpha(THEME_TEXT, BLOCK_TOKENS.alpha.muted), fontSize: subtitle.fontSize, fontWeight: subtitle.fontWeight, lineHeight: subtitle.lineHeight }
      : undefined;
    return (
      <header
        ref={ref}
        className={cn("flex items-center justify-between gap-3", className, classNames?.root)}
        style={{ ...style, ...styles?.root }}
        {...props}
      >
        <div className="min-w-0">
          <Title
            className={cn(!element && "text-xl font-bold tracking-tight", classNames?.title)}
            style={{ ...titleStyle, ...styles?.title }}
          >
            {title}
          </Title>
          {description && (
            <p
              className={cn("mt-0.5", !element && "text-muted-foreground", classNames?.description)}
              style={{ ...descriptionStyle, ...styles?.description }}
            >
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
