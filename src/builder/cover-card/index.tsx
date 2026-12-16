"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import type { PartProps } from "../_shared/parts";
import { StretchedAction, focusWithin } from "../_shared/stretched-action";
import { ImageWithFallback } from "../image-with-fallback";

type Part = "root" | "badge" | "title" | "progress";

export interface CoverCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "title">, PartProps<Part> {
  title: string;
  /** Selos brancos sobre a foto (tipo, categoria…). */
  badges?: string[];
  imageUrl?: string | null;
  /** 0 a 100. Sem o valor, não há barra. */
  progress?: number;
  href?: string;
  onOpen?: () => void;
}

/** Card com capa (PO, HCK-137, opção A): a foto ocupa o card todo, o texto branco fica por cima, 16:9. */
const CoverCard = React.forwardRef<HTMLElement, CoverCardProps>(
  ({ title, badges, imageUrl, progress, href, onOpen, classNames, styles, className, style, ...props }, ref) => {
    const pct = progress === undefined ? undefined : Math.min(100, Math.max(0, Math.round(progress)));
    return (
      <article
        ref={ref}
        className={cn(
          "group relative w-full overflow-hidden rounded-xl border border-border/60 bg-card text-card-foreground shadow-sm",
          focusWithin,
          className,
          classNames?.root,
        )}
        style={{ ...style, ...styles?.root }}
        {...props}
      >
        {/* 16:9 por preenchimento: `aspect-ratio` não existe nas TVs antigas */}
        <div className="pt-[56.25%]" aria-hidden="true" />
        <div className="absolute inset-0">
          <ImageWithFallback src={imageUrl} alt="" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/10" />
          <div className="relative flex h-full flex-col justify-end p-4 text-white">
            <div className="space-y-2">
              {badges && badges.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {badges.map((badge) => (
                    <span
                      key={badge}
                      className={cn(
                        "inline-flex items-center whitespace-nowrap rounded-full border border-transparent bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-primary-ink",
                        classNames?.badge,
                      )}
                      style={styles?.badge}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              )}
              <h3 className="text-base font-semibold leading-snug md:text-[17px]">
                <StretchedAction
                  href={href}
                  onOpen={onOpen}
                  className={cn("line-clamp-2 block", classNames?.title)}
                  style={styles?.title}
                >
                  {title}
                </StretchedAction>
              </h3>
              {pct !== undefined && (
                <div className="flex items-center gap-3">
                  <div
                    role="progressbar"
                    aria-label={title}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={pct}
                    className={cn("relative h-2 w-full overflow-hidden rounded-full bg-white/30", classNames?.progress)}
                    style={styles?.progress}
                  >
                    <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs font-semibold tabular-nums">{pct}%</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  },
);
CoverCard.displayName = "CoverCard";

export { CoverCard };
