import * as React from "react";

import { cn } from "../../lib/cn";

interface StretchedActionProps {
  href?: string;
  onOpen?: () => void;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

// O card inteiro é clicável sem aninhar controles: o link (ou botão) fica no
// título e o `::after` cobre o card, que precisa ser `relative`.
const overlay = "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none";

/** Título que abre o item. Sem `href` nem `onOpen`, é só texto. */
export function StretchedAction({ href, onOpen, className, style, children }: StretchedActionProps) {
  if (href) {
    return (
      <a href={href} onClick={onOpen} className={cn(overlay, className)} style={style}>
        {children}
      </a>
    );
  }
  if (onOpen) {
    return (
      <button type="button" onClick={onOpen} className={cn(overlay, "text-left", className)} style={style}>
        {children}
      </button>
    );
  }
  return (
    <span className={className} style={style}>
      {children}
    </span>
  );
}

/** Anel de foco do card quando o título tem o foco. */
export const focusWithin = "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2";
