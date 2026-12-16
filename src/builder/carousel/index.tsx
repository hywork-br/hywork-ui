"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "../../lib/cn";
import {
  Carousel as CoreCarousel,
  CarouselNext as CoreCarouselNext,
  CarouselPrevious as CoreCarouselPrevious,
  useCarousel,
} from "../../core/carousel";

export interface CarouselIndicatorsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  count: number;
  selected: number;
  onSelect: (index: number) => void;
  /** Cor escolhida pelo administrador; sem ela, a do cliente. */
  activeColor?: string;
  /** Cor das outras bolinhas, quando o administrador escolheu. */
  inactiveColor?: string;
}

/**
 * Uma bolinha por página: a ativa alonga (24x8) na cor do cliente, as outras são 8x8 cinza.
 * Solto, serve ao carrossel com motor próprio.
 */
const CarouselIndicators = ({ count, selected, onSelect, activeColor, inactiveColor, className, ...props }: CarouselIndicatorsProps) => {
  if (count < 2) return null;
  return (
    <div className={cn("mt-4 flex justify-center gap-1.5", className)} {...props}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Ir para o item ${i + 1}`}
          aria-current={i === selected || undefined}
          onClick={() => onSelect(i)}
          className={cn(
            "h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:!transition-none",
            i === selected ? "w-6 bg-primary" : "w-2 bg-gray-300",
          )}
          style={{ backgroundColor: i === selected ? activeColor : inactiveColor }}
        />
      ))}
    </div>
  );
};

function EmblaIndicators() {
  const { api } = useCarousel();
  const [state, setState] = React.useState({ count: 0, selected: 0 });

  React.useEffect(() => {
    if (!api) return;
    const update = () => setState({ count: api.scrollSnapList().length, selected: api.selectedScrollSnap() });
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return <CarouselIndicators count={state.count} selected={state.selected} onSelect={(i) => api?.scrollTo(i)} />;
}

/**
 * Carrossel do portal (PO, HCK-137, opção A): setas sobre o conteúdo e
 * indicador embaixo. Mesma API do `Carousel` do core (`CarouselContent` e
 * `CarouselItem` são os dele); o indicador aparece sozinho com 2 itens ou mais.
 */
const Carousel = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<typeof CoreCarousel>>(
  ({ className, children, ...props }, ref) => (
    <CoreCarousel ref={ref} className={cn("w-full flex-col items-stretch gap-0", className)} {...props}>
      <div className="relative w-full">{children}</div>
      <EmblaIndicators />
    </CoreCarousel>
  ),
);
Carousel.displayName = "Carousel";

const arrow =
  "absolute top-1/2 z-10 order-none h-8 w-8 -translate-y-1/2 border-0 bg-white/55 p-0 text-slate-700 shadow-md hover:bg-white/80";

const CarouselPrevious = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof CoreCarouselPrevious>>(
  ({ className, children, ...props }, ref) => (
    <CoreCarouselPrevious ref={ref} className={cn(arrow, "left-2", className)} {...props}>
      {children ?? <ChevronLeft className="h-[18px] w-[18px]" aria-hidden="true" />}
    </CoreCarouselPrevious>
  ),
);
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof CoreCarouselNext>>(
  ({ className, children, ...props }, ref) => (
    <CoreCarouselNext ref={ref} className={cn(arrow, "right-2", className)} {...props}>
      {children ?? <ChevronRight className="h-[18px] w-[18px]" aria-hidden="true" />}
    </CoreCarouselNext>
  ),
);
CarouselNext.displayName = "CarouselNext";

export interface CarouselArrowProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  direction: "previous" | "next";
}

/** A seta do carrossel, solta, para quem tem motor próprio. Fica sobre o conteúdo de um pai `relative`. */
const CarouselArrow = React.forwardRef<HTMLButtonElement, CarouselArrowProps>(
  ({ direction, className, children, ...props }, ref) => {
    const Icon = direction === "previous" ? ChevronLeft : ChevronRight;
    return (
      <button
        ref={ref}
        type="button"
        aria-label={direction === "previous" ? "Anterior" : "Próximo"}
        className={cn(
          arrow,
          "inline-flex items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
          direction === "previous" ? "left-2" : "right-2",
          className,
        )}
        {...props}
      >
        {children ?? <Icon className="h-[18px] w-[18px]" aria-hidden="true" />}
      </button>
    );
  },
);
CarouselArrow.displayName = "CarouselArrow";

export { Carousel, CarouselPrevious, CarouselNext, CarouselArrow, CarouselIndicators };
export { CarouselContent, CarouselItem } from "../../core/carousel";
