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
/** Letra do texto curvo: cabe na faixa de ~120° até 12 caracteres. */
export function badgeTextSize(text: string): number {
  return Math.min(9, (80 / Math.max(text.length, 1) - 1.8) / 0.7);
}

/*
 * Geometria do protótipo (HCK-503): a foto é um círculo de mesmo raio deslocado
 * 16 unidades para cima e à direita, então a faixa é mais grossa às 7h e some
 * às 10h e às 4h. A ponta de cima esmaece; o texto acompanha a faixa.
 */
const CRESCENT =
  "M0 50a50 50 0 1 0 100 0a50 50 0 1 0-100 0ZM8 36.14a50 50 0 1 0 100 0a50 50 0 1 0-100 0Z";
// Máscara da faixa de vidro: a mesma meia-lua, escalável (o círculo externo recorta via rounded-full).
const CRESCENT_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path fill-rule='evenodd' d='${CRESCENT}'/></svg>`,
)}")`;
// Vidro: cor do grupo translúcida, mais forte embaixo (aceita hsl(var(--x)) via color-mix); sem backdrop-filter a cor fica quase opaca.
const GLASS =
  "[background:linear-gradient(167deg,color-mix(in_srgb,var(--c)_92%,transparent)_20%,color-mix(in_srgb,var(--c)_92%,transparent)_55%)] " +
  "supports-[backdrop-filter]:[background:linear-gradient(167deg,color-mix(in_srgb,var(--c)_35%,transparent)_20%,color-mix(in_srgb,var(--c)_72%,transparent)_55%)] " +
  "supports-[backdrop-filter]:[backdrop-filter:blur(var(--b))] supports-[backdrop-filter]:[-webkit-backdrop-filter:blur(var(--b))]";
const TEXT_ARC = "M11.03 27.5A45 45 0 0 0 88.97 72.5";

export function AvatarBadge({ src, name, alt, size = 40, badge, className }: AvatarBadgeProps) {
  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const showText = !!badge && size >= AVATAR_BADGE_TEXT_MIN_SIZE;
  const border = badge ? (size >= 96 ? 3 : 2) : 0;
  return (
    <span
      className={cn(
        "relative inline-block shrink-0 rounded-full border-solid border-background bg-background",
        badge && (showText ? "shadow-md" : "shadow-sm"),
        className,
      )}
      style={{ width: size, height: size, borderWidth: border }}
    >
      <Avatar className="h-full w-full">
        <AvatarImage src={src} alt={alt ?? name} />
        <AvatarFallback className="font-semibold" style={{ fontSize: size * 0.36 }}>
          {initials(name)}
        </AvatarFallback>
      </Avatar>
      {badge && showText && (
        <span
          aria-hidden
          data-glass
          className={cn("pointer-events-none absolute inset-0 rounded-full", GLASS)}
          style={
            {
              "--c": badge.color,
              "--b": `${(size * 0.035).toFixed(1)}px`,
              maskImage: CRESCENT_MASK,
              WebkitMaskImage: CRESCENT_MASK,
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
            } as React.CSSProperties
          }
        />
      )}
      {badge && (
        <>
          <svg aria-hidden viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
            {showText ? (
              <>
                <defs>
                  <clipPath id={`${id}-c`}>
                    <circle cx="50" cy="50" r="50" />
                  </clipPath>
                </defs>
                <circle cx="50" cy="50" r="49.4" strokeWidth="1.2" style={{ stroke: badge.color }} />
                <path d={CRESCENT} fillRule="evenodd" clipPath={`url(#${id}-c)`} stroke="white" strokeOpacity="0.5" strokeWidth="1.2" />
                <path id={`${id}-t`} d={TEXT_ARC} />
                <text fill="white" fontSize={badgeTextSize(badge.text)} fontWeight="700" letterSpacing="1.8" textAnchor="middle">
                  <textPath href={`#${id}-t`} startOffset="50%">{badge.text.toUpperCase()}</textPath>
                </text>
              </>
            ) : (
              <circle cx="50" cy="50" r="45" style={{ stroke: badge.color }} strokeWidth="10" />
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
