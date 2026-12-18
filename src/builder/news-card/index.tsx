"use client";

import * as React from "react";
import { Clock } from "lucide-react";

import { cn } from "../../lib/cn";
import type { PartProps } from "../_shared/parts";
import { StretchedAction, focusWithin } from "../_shared/stretched-action";
import { ImageWithFallback } from "../image-with-fallback";

type Part = "root" | "image" | "category" | "title" | "excerpt" | "date";

export interface NewsCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "title">, PartProps<Part> {
  /** `grid`: capa grande com a categoria sobre a foto (opção B). `list`: miniatura quadrada com linha divisória (opção A). */
  layout?: "grid" | "list";
  title: string;
  excerpt?: string;
  category?: string;
  /** Capa. Sem ela, ou se falhar, entra a foto genérica. */
  imageUrl?: string | null;
  /** Data já formatada (veja `formatDateTime`). */
  dateLabel?: string;
  /** Curtidas, visualizações etc., ao lado da data. */
  stats?: React.ReactNode;
  /** Etiquetas, abaixo do resumo. */
  tags?: React.ReactNode;
  /** Sem a foto: a categoria passa para cima do título. */
  hideImage?: boolean;
  href?: string;
  onOpen?: () => void;
}

/** Notícia em duas formas: capa grande (`grid`) e lista (`list`). */
const NewsCard = React.forwardRef<HTMLElement, NewsCardProps>(
  (
    { layout = "grid", title, excerpt, category, imageUrl, dateLabel, stats, tags, hideImage = false, href, onOpen, classNames, styles, className, style, ...props },
    ref,
  ) => {
    const clickable = !!href || !!onOpen;
    const list = layout === "list";
    const date = dateLabel && (
      <span className={cn("flex items-center gap-1 whitespace-nowrap text-xs text-gray-700 opacity-70", classNames?.date)} style={styles?.date}>
        <Clock className="h-3 w-3" aria-hidden="true" />
        {dateLabel}
      </span>
    );

    const titleNode = (
      <StretchedAction
        href={href}
        onOpen={onOpen}
        className={cn(list ? "font-medium" : "font-semibold", "line-clamp-2 block text-gray-900", !list && "mb-2 text-base leading-[1.4]", classNames?.title)}
        style={styles?.title}
      >
        {title}
      </StretchedAction>
    );

    const plainCategory = category && (
      <span className={cn("block text-xs font-medium text-primary-ink", classNames?.category)} style={styles?.category}>
        {category}
      </span>
    );

    if (list) {
      return (
        <article
          ref={ref}
          className={cn("relative mb-4 flex gap-4 border-b border-gray-200 pb-4 last:border-b-0", focusWithin, clickable && "cursor-pointer", className, classNames?.root)}
          style={{ ...style, ...styles?.root }}
          {...props}
        >
          {!hideImage && (
            <div
              className={cn("relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-sm", classNames?.image)}
              style={styles?.image}
            >
              <ImageWithFallback src={imageUrl} alt="" className="absolute inset-0" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            {plainCategory}
            {titleNode}
            {excerpt && (
              <p className={cn("mt-1 line-clamp-2 text-sm text-gray-700", classNames?.excerpt)} style={styles?.excerpt}>
                {excerpt}
              </p>
            )}
            {tags && <div className="mt-2 flex flex-wrap gap-1">{tags}</div>}
            {(date || stats) && (
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-700">
                {date}
                {stats}
              </div>
            )}
          </div>
        </article>
      );
    }

    return (
      <article
        ref={ref}
        className={cn(
          "relative flex flex-col overflow-hidden rounded-md border-0 bg-white shadow-sm transition-all duration-300 motion-reduce:!transition-none",
          focusWithin,
          clickable && "cursor-pointer",
          className,
          classNames?.root,
        )}
        style={{ ...style, ...styles?.root }}
        {...props}
      >
        {!hideImage && (
          <div className={cn("relative h-[200px] w-full overflow-hidden", classNames?.image)} style={styles?.image}>
            <ImageWithFallback src={imageUrl} alt="" className="absolute inset-0" />
            {category && (
              <div className="absolute left-3 top-3">
                <span
                  className={cn("rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-primary-ink", classNames?.category)}
                  style={styles?.category}
                >
                  {category}
                </span>
              </div>
            )}
          </div>
        )}
        <div className="flex flex-1 flex-col p-4">
          {hideImage && category && <div className="mb-1">{plainCategory}</div>}
          {titleNode}
          {excerpt && (
            <p className={cn("mb-3 line-clamp-3 flex-1 text-sm leading-normal text-gray-700", classNames?.excerpt)} style={styles?.excerpt}>
              {excerpt}
            </p>
          )}
          {tags && <div className="mb-3 flex flex-wrap gap-1">{tags}</div>}
          {(date || stats) && (
            <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-700">
              {date}
              {stats}
            </div>
          )}
        </div>
      </article>
    );
  },
);
NewsCard.displayName = "NewsCard";

export { NewsCard };
