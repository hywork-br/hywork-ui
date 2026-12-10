"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import { Avatar, AvatarFallback, AvatarImage } from "../../core/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../core/tooltip";

export interface AvatarBadgeInfo {
  /** Até 12 caracteres; aparece em maiúsculas na moldura e no tooltip. */
  text: string;
  /** Hex da moldura e do círculo do `BadgeIcon`. */
  color: string;
  /** Só o `BadgeIcon` usa; vai em branco. */
  icon?: React.ReactNode;
}

/** Abaixo disto o texto curvo não cabe: fica só o anel colorido. */
export const AVATAR_BADGE_TEXT_MIN_SIZE = 64;

function initials(name: string) {
  const p = name.trim().split(/\s+/).filter(Boolean);
  return ((p[0]?.[0] ?? "") + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
}

export interface AvatarBadgeProps {
  src?: string;
  /** Iniciais do fallback e texto alternativo da foto. */
  name: string;
  alt?: string;
  /** Em px. */
  size?: number;
  badge?: AvatarBadgeInfo;
  className?: string;
}

/**
 * Foto circular com moldura de selo (visual do selo: decisão da PO, protótipo
 * HCK-503; o texto é branco por ser escrito sobre a cor escolhida).
 */
export function AvatarBadge({ src, name, alt, size = 40, badge, className }: AvatarBadgeProps) {
  const id = React.useId();
  const showText = !!badge && size >= AVATAR_BADGE_TEXT_MIN_SIZE;
  const border = badge ? (size >= 96 ? 3 : 2) : 0;
  return (
    <span
      className={cn("relative inline-block shrink-0 rounded-full border-solid border-background bg-background", badge && "shadow-sm", className)}
      style={{ width: size, height: size, borderWidth: border }}
    >
      <Avatar className="h-full w-full">
        <AvatarImage src={src} alt={alt ?? name} />
        <AvatarFallback className="font-semibold" style={{ fontSize: size * 0.36 }}>
          {initials(name)}
        </AvatarFallback>
      </Avatar>
      {badge && (
        <>
          <svg aria-hidden viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
            {showText ? (
              <>
                <circle cx="50" cy="50" r="49" stroke={badge.color} strokeWidth="2" />
                {/* faixa da metade inferior, de 9h a 3h passando por 6h */}
                <path d="M 7 50 A 43 43 0 0 0 93 50" stroke={badge.color} strokeWidth="14" />
                <path id={`${id}-t`} d="M 4 50 A 46 46 0 0 0 96 50" />
                <text fill="white" fontSize="9" fontWeight="700" letterSpacing="2" textAnchor="middle">
                  <textPath href={`#${id}-t`} startOffset="50%">{badge.text.toUpperCase()}</textPath>
                </text>
              </>
            ) : (
              <circle cx="50" cy="50" r="45" stroke={badge.color} strokeWidth="10" />
            )}
          </svg>
          <span className="sr-only">{badge.text}</span>
        </>
      )}
    </span>
  );
}

export interface BadgeIconProps {
  badge: AvatarBadgeInfo;
  /** Em px. */
  size?: number;
  className?: string;
}

/** Círculo pequeno na cor do selo, com o ícone em branco, para ao lado de um nome. */
export function BadgeIcon({ badge, size = 16, className }: BadgeIconProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            role="img"
            aria-label={badge.text}
            tabIndex={0}
            style={{ width: size, height: size, backgroundColor: badge.color }}
            className={cn(
              "inline-flex shrink-0 items-center justify-center rounded-full text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink [&>svg]:h-[62%] [&>svg]:w-[62%]",
              className,
            )}
          >
            {badge.icon}
          </span>
        </TooltipTrigger>
        <TooltipContent>{badge.text}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
