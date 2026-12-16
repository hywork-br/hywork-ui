"use client";

import * as React from "react";
import { FileText } from "lucide-react";

import { cn } from "../../lib/cn";
import type { PartProps } from "../_shared/parts";
import { StretchedAction, focusWithin } from "../_shared/stretched-action";

type Part = "root" | "preview" | "name" | "size";

export interface DocumentCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "title">, PartProps<Part> {
  name: string;
  /** Tamanho já formatado ("2,4 MB"). */
  sizeLabel?: string;
  /** O que aparece na prévia: miniatura ou ícone. Sem ele, o ícone de documento. */
  preview?: React.ReactNode;
  href?: string;
  onOpen?: () => void;
}

/**
 * Documento em grade (PO, HCK-137, opção A): prévia grande em fundo creme, nome e tamanho no rodapé.
 * Em lista ou visualização menor a PO escolheu o `FileThumbnail` (opção C).
 */
const DocumentCard = React.forwardRef<HTMLElement, DocumentCardProps>(
  ({ name, sizeLabel, preview, href, onOpen, classNames, styles, className, style, ...props }, ref) => (
    <article
      ref={ref}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-md border border-gray-200 bg-white transition-shadow hover:border-primary-200 hover:shadow-xl motion-reduce:!transition-none",
        focusWithin,
        className,
        classNames?.root,
      )}
      style={{ ...style, ...styles?.root }}
      {...props}
    >
      {/* 4:3 por preenchimento: `aspect-ratio` não existe nas TVs antigas */}
      <div
        className={cn("relative mx-2.5 mt-2.5 overflow-hidden rounded bg-hw-document-preview", classNames?.preview)}
        style={styles?.preview}
      >
        <div className="pt-[75%]" aria-hidden="true" />
        <div className="absolute inset-0 flex items-center justify-center">
          {preview ?? <FileText className="h-10 w-10 text-primary-ink" aria-hidden="true" />}
        </div>
      </div>
      <div className="mt-2 min-h-[60px] rounded-b-md border-t border-gray-100 bg-white px-3 py-2.5">
        <p className="truncate text-[13px] font-bold leading-tight text-gray-700" title={name}>
          <StretchedAction
            href={href}
            onOpen={onOpen}
            className={cn("block truncate", classNames?.name)}
            style={styles?.name}
          >
            {name}
          </StretchedAction>
        </p>
        {sizeLabel && (
          <p className={cn("text-[11px] font-semibold text-gray-400", classNames?.size)} style={styles?.size}>
            {sizeLabel}
          </p>
        )}
      </div>
    </article>
  ),
);
DocumentCard.displayName = "DocumentCard";

export { DocumentCard };
