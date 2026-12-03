"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import { Checkbox } from "../../core/checkbox";

/**
 * "Selecionar tudo" de uma lista de escolha (diálogo de páginas, pastas, fontes).
 *
 * Age só sobre `ids`, os itens visíveis e marcáveis (busca aplicada, travados de
 * fora): marcar une os `ids` à seleção; desmarcar tira só os `ids`, e o que está
 * marcado fora da busca fica. Parcial = estado misto. Sem `ids`, não renderiza.
 */
export interface SelectAllRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Ids visíveis e marcáveis. */
  ids: readonly string[];
  /** A seleção inteira da tela, inclusive o que está fora de `ids`. */
  selected: ReadonlySet<string> | readonly string[];
  /** Recebe a seleção nova, em Set. */
  onChange: (next: Set<string>) => void;
  /** Padrão: "Selecionar tudo". */
  label?: React.ReactNode;
  disabled?: boolean;
}

const SelectAllRow = React.forwardRef<HTMLDivElement, SelectAllRowProps>(
  ({ ids, selected, onChange, label = "Selecionar tudo", disabled, className, ...props }, ref) => {
    const id = React.useId();
    if (ids.length === 0) return null;
    const marked: ReadonlySet<string> = selected instanceof Set ? selected : new Set(selected);
    const count = ids.filter((item) => marked.has(item)).length;
    const all = count === ids.length;
    return (
      <div ref={ref} className={cn("flex items-center gap-2", className)} {...props}>
        <Checkbox
          id={id}
          checked={count === 0 ? false : all ? true : "indeterminate"}
          disabled={disabled}
          onCheckedChange={() => {
            const next = new Set(marked);
            for (const item of ids) {
              if (all) next.delete(item);
              else next.add(item);
            }
            onChange(next);
          }}
        />
        <label htmlFor={id} className={cn("text-sm font-medium", disabled && "cursor-not-allowed opacity-50")}>
          {label}
        </label>
      </div>
    );
  },
);
SelectAllRow.displayName = "SelectAllRow";

export { SelectAllRow };
