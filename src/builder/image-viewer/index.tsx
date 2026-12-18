"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { cn } from "../../lib/cn";
import { Dialog, DialogOverlay, DialogPortal, DialogTitle } from "../../core/dialog";

export interface ImageViewerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  src: string;
  alt: string;
  /** A atividade ao lado (curtir, comentários). Sem ela, só a foto. */
  children?: React.ReactNode;
  /** Sem a função, a seta não aparece. As setas do teclado fazem o mesmo. */
  onPrevious?: () => void;
  onNext?: () => void;
  closeLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  /** Raiz da janela (o cartão). */
  className?: string;
  style?: React.CSSProperties;
}

const control =
  "absolute z-10 inline-flex items-center justify-center rounded-full bg-white p-2 text-slate-600 shadow-md ring-1 ring-slate-200 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:!transition-none";

/**
 * Foto em tela cheia (PO, HCK-137, opção D): fundo claro, a foto à esquerda e a
 * atividade em coluna de 390px ao lado (embaixo no celular). Parte do `Dialog`
 * do core: o Radix prende o foco, fecha com Esc e devolve o foco a quem abriu.
 * As setas do teclado trocam de foto, exceto enquanto se digita na atividade.
 */
function ImageViewer({
  open, onOpenChange, src, alt, children, onPrevious, onNext,
  closeLabel = "Fechar", previousLabel = "Foto anterior", nextLabel = "Próxima foto", className, style,
}: ImageViewerProps) {
  const onKeyDown = (e: React.KeyboardEvent) => {
    const t = e.target as HTMLElement;
    if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    if (e.key === "ArrowLeft" && onPrevious) onPrevious();
    else if (e.key === "ArrowRight" && onNext) onNext();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="bg-slate-100/95" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onKeyDown={onKeyDown}
          className={cn(
            "fixed left-1/2 top-1/2 z-50 grid h-[calc(100%-2rem)] max-h-[800px] w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl focus-visible:outline-none",
            children ? "grid-rows-[minmax(0,1fr)_minmax(0,45%)] md:grid-cols-[minmax(0,1fr)_390px] md:grid-rows-1" : "grid-rows-1",
            className,
          )}
          style={style}
        >
          <DialogTitle className="sr-only">{alt}</DialogTitle>
          <div className="relative flex min-h-0 items-center justify-center bg-slate-50">
            <img src={src} alt={alt} className="max-h-full max-w-full object-contain" />
            {onPrevious && (
              <button type="button" onClick={onPrevious} aria-label={previousLabel} className={cn(control, "left-3 top-1/2 -translate-y-1/2")}>
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
            {onNext && (
              <button type="button" onClick={onNext} aria-label={nextLabel} className={cn(control, "right-3 top-1/2 -translate-y-1/2")}>
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
            <DialogPrimitive.Close aria-label={closeLabel} className={cn(control, "right-3 top-3")}>
              <X className="h-5 w-5" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>
          {children && (
            <div className="min-h-0 overflow-y-auto border-t border-slate-200 p-4 text-sm text-slate-900 md:border-l md:border-t-0">
              {children}
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

export { ImageViewer };
