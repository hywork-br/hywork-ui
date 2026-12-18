import * as React from "react";

import { cn } from "../../lib/cn";

/**
 * Listagem em linhas do portal (HCK-137, Listagem em linhas · A): só um filete
 * entre as linhas, sem caixa nem fundo. Cada linha tem título, apoio e, à
 * direita, os selos e botões de quem usa. No celular a ação desce para baixo do
 * texto; a partir de `sm` fica ao lado.
 */
const RowList = React.forwardRef<HTMLUListElement, React.HTMLAttributes<HTMLUListElement>>(
  ({ className, ...props }, ref) => <ul ref={ref} className={cn("divide-y divide-gray-200", className)} {...props} />,
);
RowList.displayName = "RowList";

export interface RowListItemProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "title"> {
  title: React.ReactNode;
  /** Linha de apoio abaixo do título (data, autoria, regra). */
  description?: React.ReactNode;
  /** Selo ao lado do título (versão, categoria). */
  badge?: React.ReactNode;
  /** Status e botões, à direita. */
  actions?: React.ReactNode;
}

const RowListItem = React.forwardRef<HTMLLIElement, RowListItemProps>(
  ({ title, description, badge, actions, className, ...props }, ref) => (
    <li
      ref={ref}
      className={cn("flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between", className)}
      {...props}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="truncate text-left text-sm font-bold text-slate-900">{title}</span>
          {badge}
        </div>
        {description && <p className="mt-0.5 text-xs font-medium text-slate-500">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </li>
  ),
);
RowListItem.displayName = "RowListItem";

export { RowList, RowListItem };
