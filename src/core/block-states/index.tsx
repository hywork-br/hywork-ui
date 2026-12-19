import * as React from "react";

import { cn } from "../../lib/cn";
import { BLOCK_TOKENS, THEME_TEXT, withAlpha } from "../../blocks/index";
import { Skeleton } from "../skeleton";

const { typography, spacing, alpha, states } = BLOCK_TOKENS;

const textStyle = (muted = false): React.CSSProperties => ({
  color: muted ? withAlpha(THEME_TEXT, alpha.muted) : THEME_TEXT,
  fontSize: typography.body.fontSize,
  fontWeight: typography.body.fontWeight,
  lineHeight: typography.body.lineHeight,
});

export interface BlockLoadingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** O formato do conteúdo que vai ocupar o lugar: linhas, cards em grade ou cards em fileira. */
  variant?: "list" | "cards" | "carousel";
  /** Quantos itens desenhar. */
  count?: number;
}

/** Estado "Carregando" dos elementos do construtor (HCK-888, R9): blocos cinza no formato do conteúdo. */
const BlockLoading = React.forwardRef<HTMLDivElement, BlockLoadingProps>(
  ({ variant = "list", count = 3, className, style, ...props }, ref) => {
    const items = Array.from({ length: count }, (_, index) => index);
    const card = (index: number) => (
      <Skeleton
        key={index}
        className={variant === "carousel" ? "h-48 w-60 shrink-0" : "h-48"}
        style={{ borderRadius: BLOCK_TOKENS.radius.card }}
      />
    );
    return (
      <div
        ref={ref}
        role="status"
        aria-busy="true"
        aria-label="Carregando"
        data-variant={variant}
        className={cn(
          variant === "list" && "flex flex-col",
          variant === "cards" && "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
          variant === "carousel" && "flex overflow-hidden",
          className,
        )}
        style={{ gap: spacing.itemGap, ...style }}
        {...props}
      >
        {variant === "list"
          ? items.map((index) => (
              <div key={index} className="flex items-center" style={{ gap: spacing.scale[3] }}>
                <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
                <div className="flex-1" style={{ display: "grid", gap: spacing.scale[2] }}>
                  <Skeleton className="h-3.5 w-2/5" />
                  <Skeleton className="h-3 w-1/4" />
                </div>
              </div>
            ))
          : items.map(card)}
      </div>
    );
  },
);
BlockLoading.displayName = "BlockLoading";

export interface BlockEmptyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** O ícone do elemento. */
  icon: React.ReactNode;
  /** Troca o texto padrão ("Nenhum aniversariante este mês."). */
  message?: React.ReactNode;
}

/** Estado "Sem itens": ícone do elemento e texto de 14px. */
const BlockEmpty = React.forwardRef<HTMLDivElement, BlockEmptyProps>(
  ({ icon, message = states.empty, className, style, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col items-center justify-center text-center", className)}
      style={{ gap: spacing.scale[2], padding: spacing.scale[6], ...style }}
      {...props}
    >
      <span aria-hidden="true" className="inline-flex [&>svg]:h-8 [&>svg]:w-8" style={{ color: withAlpha(THEME_TEXT, alpha.muted) }}>
        {icon}
      </span>
      <p style={textStyle(true)}>{message}</p>
    </div>
  ),
);
BlockEmpty.displayName = "BlockEmpty";

export interface BlockErrorProps extends React.HTMLAttributes<HTMLDivElement> {
  message?: React.ReactNode;
}

/** Estado "Erro": só o texto de 14px, sem botão. */
const BlockError = React.forwardRef<HTMLDivElement, BlockErrorProps>(
  ({ message = states.error, className, style, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn("text-center", className)}
      style={{ padding: spacing.scale[6], ...textStyle(true), ...style }}
      {...props}
    >
      {message}
    </div>
  ),
);
BlockError.displayName = "BlockError";

export { BlockLoading, BlockEmpty, BlockError };
