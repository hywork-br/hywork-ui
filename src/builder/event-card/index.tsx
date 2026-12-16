import * as React from "react";

import { cn } from "../../lib/cn";
import type { PartProps } from "../_shared/parts";

type Part = "root" | "bar" | "title" | "category" | "date";

export interface EventCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "title">, PartProps<Part> {
  title: string;
  category?: string;
  /** Data e hora já formatadas ("12 mar, 14:00"). */
  dateLabel?: string;
  /** Cor da categoria, definida pelo administrador. Sem ela, a cor do cliente. */
  color?: string;
  /** Com ela, o card é um botão. */
  onOpen?: () => void;
}

const pill = "inline-block rounded-full px-2 py-0.5 text-[11px] font-medium text-white";

/** Evento (PO, HCK-137, opção A): barra na cor da categoria, com categoria e data em selos. */
const EventCard = React.forwardRef<HTMLElement, EventCardProps>(
  ({ title, category, dateLabel, color, onOpen, classNames, styles, className, style, ...props }, ref) => {
    const tint = color ? { backgroundColor: color } : undefined;
    const Root = (onOpen ? "button" : "div") as React.ElementType;
    return (
      <Root
        ref={ref}
        type={onOpen ? "button" : undefined}
        onClick={onOpen}
        className={cn(
          "group flex w-full min-w-0 items-start gap-x-3 rounded-lg border border-gray-200 bg-gray-100 px-3 py-3.5 text-left sm:rounded-xl sm:px-4 sm:py-3",
          onOpen && "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className,
          classNames?.root,
        )}
        style={{ ...style, ...styles?.root }}
        {...props}
      >
        <span
          aria-hidden="true"
          className={cn("w-1 flex-none self-stretch rounded-full bg-primary", classNames?.bar)}
          style={{ ...tint, ...styles?.bar }}
        />
        <span className="min-w-0 flex-1">
          <span className={cn("block text-sm font-semibold leading-5 text-gray-700", classNames?.title)} style={styles?.title}>
            {title}
          </span>
          {category && (
            <span
              className={cn(pill, "mt-1 max-w-full truncate bg-primary", classNames?.category)}
              style={{ ...tint, ...styles?.category }}
            >
              {category}
            </span>
          )}
          {dateLabel && (
            <span className={cn(pill, "ml-1 bg-primary", classNames?.date)} style={{ ...tint, ...styles?.date }}>
              {dateLabel}
            </span>
          )}
        </span>
      </Root>
    );
  },
);
EventCard.displayName = "EventCard";

export { EventCard };
