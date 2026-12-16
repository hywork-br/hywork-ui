"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import {
  Table as CoreTable,
  TableBody as CoreTableBody,
  TableCaption,
  TableCell as CoreTableCell,
  TableFooter,
  TableHead as CoreTableHead,
  TableHeader as CoreTableHeader,
  TableRow as CoreTableRow,
} from "../../core/table";
import type { TableProps } from "../../core/table";
import { Avatar, AvatarFallback, AvatarImage, avatarToneFor } from "../../core/avatar";

/**
 * Listagem em tabela do portal (HCK-137, Listagem em tabela · E): linhas altas,
 * cabeçalho cinza claro sem maiúsculas e só um filete entre as linhas, dentro de
 * uma caixa de canto grande. Mesma API de partes do core, e continua sendo uma
 * `<table>` de verdade (leitor de tela anuncia linha e coluna).
 *
 * No celular o texto das células quebra em vez de empurrar a largura: a rolagem
 * horizontal só aparece quando as colunas não cabem mesmo assim.
 *
 * Sem listra por padrão: a amostra eleita não tem. `striped` liga, como no core.
 */
const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, wrapperClassName, striped = false, ...props }, ref) => (
    <CoreTable
      ref={ref}
      striped={striped}
      wrapperClassName={cn("rounded-lg border border-slate-100 bg-white", wrapperClassName)}
      className={cn("rounded-none border-0", className)}
      {...props}
    />
  ),
);
Table.displayName = "Table";

const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <CoreTableHeader ref={ref} className={cn("bg-slate-50", className)} {...props} />,
);
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <CoreTableBody ref={ref} className={cn("divide-slate-100", className)} {...props} />,
);
TableBody.displayName = "TableBody";

const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => <CoreTableRow ref={ref} className={cn("hover:bg-slate-50", className)} {...props} />,
);
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <CoreTableHead
      ref={ref}
      className={cn("h-auto whitespace-normal px-4 py-4 text-xs font-semibold normal-case tracking-normal text-slate-500", className)}
      {...props}
    />
  ),
);
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <CoreTableCell ref={ref} className={cn("break-words px-4 py-4 text-sm font-semibold text-slate-700", className)} {...props} />
  ),
);
TableCell.displayName = "TableCell";

export interface TablePersonCellProps extends Omit<React.TdHTMLAttributes<HTMLTableCellElement>, "children"> {
  name: string;
  /** Linha de apoio abaixo do nome (cargo, área). */
  description?: string;
  imageUrl?: string;
  /** Foto pronta, no lugar da de `imageUrl`. */
  avatar?: React.ReactNode;
  /** Ao lado do nome: selos. */
  nameExtra?: React.ReactNode;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");

/** Célula de pessoa: foto de 40px (iniciais se não houver) ao lado do nome. */
const TablePersonCell = React.forwardRef<HTMLTableCellElement, TablePersonCellProps>(
  ({ name, description, imageUrl, avatar, nameExtra, className, ...props }, ref) => (
    <TableCell ref={ref} className={className} {...props}>
      <div className="flex min-w-0 items-center gap-3">
        {avatar ?? (
          <Avatar className="size-10">
            {imageUrl && <AvatarImage src={imageUrl} alt="" />}
            <AvatarFallback tone={avatarToneFor(name)} aria-hidden="true">
              {initials(name)}
            </AvatarFallback>
          </Avatar>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="line-clamp-2 break-words font-semibold text-slate-900">{name}</p>
            {nameExtra}
          </div>
          {description && <p className="line-clamp-1 text-xs font-medium text-slate-500">{description}</p>}
        </div>
      </div>
    </TableCell>
  ),
);
TablePersonCell.displayName = "TablePersonCell";

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption, TablePersonCell };
export type { TableProps };
