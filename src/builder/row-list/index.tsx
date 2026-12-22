import * as React from "react";

import { cn } from "../../lib/cn";

/**
 * Listagem em linhas do portal (HCK-137, Listagem em linhas · A): só um filete
 * entre as linhas, sem caixa nem fundo. Cada linha tem título, apoio e, à
 * direita, os selos e botões de quem usa. No celular a ação desce para baixo do
 * texto; a partir de `sm` fica ao lado.
 *
 * Com `icon`, a linha ganha um quadrado de 32px à esquerda que separa os tipos de
 * item da mesma lista (enquete, quiz). Proposta da HCK-917, aguardando o aval da PO.
 */
const RowList = React.forwardRef<HTMLUListElement, React.HTMLAttributes<HTMLUListElement>>(
  ({ className, ...props }, ref) => <ul ref={ref} className={cn("divide-y divide-gray-200", className)} {...props} />,
);
RowList.displayName = "RowList";

const iconTones = {
  neutral: "bg-muted text-muted-foreground",
  informative: "bg-hw-status-info/15 text-hw-status-info",
  attention: "bg-hw-status-warning/15 text-hw-status-warning",
};

export interface RowListItemProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "title"> {
  title: React.ReactNode;
  /** Mostra o título inteiro, em mais de uma linha. Sem ele, corta com reticências. */
  wrapTitle?: boolean;
  /** Tipo do item, acima do título ("Enquete"). */
  eyebrow?: React.ReactNode;
  icon?: React.ReactNode;
  iconTone?: keyof typeof iconTones;
  /** Linha de apoio abaixo do título (data, autoria, regra). */
  description?: React.ReactNode;
  /** Selo ao lado do título (versão, categoria). */
  badge?: React.ReactNode;
  /** Status e botões, à direita. */
  actions?: React.ReactNode;
}

const RowListItem = React.forwardRef<HTMLLIElement, RowListItemProps>(
  ({ title, wrapTitle, eyebrow, icon, iconTone = "neutral", description, badge, actions, className, ...props }, ref) => {
    const text = (
      <div className="min-w-0">
        {eyebrow && <p className="mb-0.5 text-xs text-slate-500">{eyebrow}</p>}
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn("text-left text-sm font-bold text-slate-900", wrapTitle ? "min-w-0 break-words" : "truncate")}>{title}</span>
          {badge}
        </div>
        {description && <p className="mt-0.5 text-xs font-medium text-slate-500">{description}</p>}
      </div>
    );
    return (
    <li
      ref={ref}
      className={cn("flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between", className)}
      {...props}
    >
      {icon ? (
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md [&>svg]:h-4 [&>svg]:w-4", iconTones[iconTone])}
          >
            {icon}
          </span>
          {text}
        </div>
      ) : (
        text
      )}
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </li>
    );
  },
);
RowListItem.displayName = "RowListItem";

export { RowList, RowListItem };
