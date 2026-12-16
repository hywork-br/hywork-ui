"use client";

import * as React from "react";

import { cn } from "../../lib/cn";

/** Foto genérica de escritório do banco de imagens, a mesma que o portal usa em notícia sem capa (PO, HCK-137, opção A). */
export const DEFAULT_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop";

export interface ImageWithFallbackProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  /** Sem URL, ou com URL que falha, aparece a alternativa. */
  src?: string | null;
  /** Alternativa. Se ela também falhar (ou vier vazia), fica uma área neutra. */
  fallbackSrc?: string;
  alt: string;
}

/** Imagem de capa que nunca fica quebrada: sem URL ou com erro, troca pela alternativa. */
const ImageWithFallback = React.forwardRef<HTMLImageElement, ImageWithFallbackProps>(
  ({ src, fallbackSrc = DEFAULT_FALLBACK_IMAGE, alt, className, style, ...props }, ref) => {
    // Guardam a URL a que se referem: URL nova recomeça sozinha.
    const [failed, setFailed] = React.useState<string>();
    const [fallbackFailed, setFallbackFailed] = React.useState<string>();

    const useFallback = !src || failed === src;
    const current = useFallback ? fallbackSrc : src;

    if (!current || (useFallback && fallbackFailed === fallbackSrc)) {
      return <div role="img" aria-label={alt} data-state="empty" className={cn("h-full w-full bg-muted", className)} style={style} />;
    }

    return (
      <img
        ref={ref}
        src={current}
        alt={alt}
        data-state={useFallback ? "fallback" : "image"}
        onError={() => (useFallback ? setFallbackFailed(fallbackSrc) : setFailed(src ?? undefined))}
        className={cn("h-full w-full object-cover", className)}
        style={style}
        {...props}
      />
    );
  },
);
ImageWithFallback.displayName = "ImageWithFallback";

export { ImageWithFallback };
