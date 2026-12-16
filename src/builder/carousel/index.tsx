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

/** Uma bolinha por slide: a ativa alonga (24x8) na cor do cliente, as outras são 8x8 cinza. */
function CarouselDots() {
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

  if (state.count < 2) return null;
  return (
    <div className="mt-4 flex justify-center gap-1.5">
      {Array.from({ length: state.count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Ir para o item ${i + 1}`}
          aria-current={i === state.selected || undefined}
          onClick={() => api?.scrollTo(i)}
          className={cn(
            "h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:!transition-none",
            i === state.selected ? "w-6 bg-primary" : "w-2 bg-gray-300",
          )}
        />
      ))}
    </div>
  );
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
      <CarouselDots />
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

export { Carousel, CarouselPrevious, CarouselNext };
export { CarouselContent, CarouselItem } from "../../core/carousel";
