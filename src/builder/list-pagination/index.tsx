"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import { Button } from "../button";
import type { ListPaginationProps } from "../../platform/list-pagination";

/**
 * Paginação do portal (HCK-137, Paginação · C): intervalo à esquerda e, à
 * direita, "Anterior", a página atual ("1 / 8") e "Próxima", com texto. Mesma API
 * e mesma contagem do `ListPagination` da plataforma (por `perPage` e `total`, ou
 * sequencial por `hasNext`). Em tela estreita o intervalo vai para cima dos botões.
 */
const ListPagination = React.forwardRef<HTMLDivElement, ListPaginationProps>(
  (
    { page, perPage, total, hasNext, onPageChange, itemLabel = "itens", pageLabel, disabled = false, className, ...props },
    ref,
  ) => {
    const contada = typeof total === "number" && typeof perPage === "number";

    const totalPaginas = contada ? Math.max(1, Math.ceil(total! / perPage!)) : undefined;
    const paginaAtual = Math.min(Math.max(1, page), totalPaginas ?? Number.POSITIVE_INFINITY);

    const temAnterior = paginaAtual > 1;
    const temProxima = contada ? paginaAtual < totalPaginas! : Boolean(hasNext);

    if (contada && total === 0) return null;
    if (!contada && !temAnterior && !temProxima) return null;

    const primeiro = contada ? (paginaAtual - 1) * perPage! + 1 : 0;
    const ultimo = contada ? Math.min(paginaAtual * perPage!, total!) : 0;

    return (
      <div
        ref={ref}
        role="navigation"
        aria-label="Paginação"
        className={cn(
          "flex flex-col gap-3 border-t border-slate-100 px-5 py-4 text-xs font-semibold text-slate-500 sm:flex-row sm:items-center sm:justify-between",
          className,
        )}
        {...props}
      >
        <p aria-live="polite">
          {contada ? (
            <>
              {primeiro}–{ultimo} de {total} {itemLabel}
            </>
          ) : (
            (pageLabel?.(paginaAtual) ?? <>Página {paginaAtual}</>)
          )}
        </p>

        {(!contada || totalPaginas! > 1) && (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-8 rounded-md px-3 text-xs font-medium"
              disabled={disabled || !temAnterior}
              onClick={() => onPageChange(paginaAtual - 1)}
            >
              Anterior
            </Button>
            {contada && (
              <span className="rounded-md bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700">
                {paginaAtual} / {totalPaginas}
              </span>
            )}
            <Button
              type="button"
              variant="outline"
              className="h-8 rounded-md px-3 text-xs font-medium"
              disabled={disabled || !temProxima}
              onClick={() => onPageChange(paginaAtual + 1)}
            >
              Próxima
            </Button>
          </div>
        )}
      </div>
    );
  },
);
ListPagination.displayName = "ListPagination";

export { ListPagination };
export type { ListPaginationProps };
