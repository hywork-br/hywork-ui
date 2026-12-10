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
/** Letra do texto curvo: cabe na faixa de ~105° até 12 caracteres. */
export function badgeTextSize(text: string): number {
  return Math.min(8, (84 / Math.max(text.length, 1) - 2.8) / 0.68);
}

/*
 * Geometria medida no protótipo (HCK-503): faixa de largura constante (raio 35,8 a 50) das 4h
 * às 10h30, com as pontas cortadas por um círculo maior no alto à direita; a ponta de cima
 * esmaece no gradiente. O texto corre no meio da faixa, centrado pouco à esquerda das 6h.
 */
const BAND =
  "M93.29 75.02A50 50 0 1 1 8.54 22.05A78.5 78.5 0 0 0 16.15 38.35A35.8 35.8 0 0 0 75.31 75.32A78.5 78.5 0 0 0 93.29 75.02Z";
const BAND_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='${BAND}'/></svg>`,
)}")`;
// Pontas que se dissolvem na foto, como no protótipo: o ângulo (0 = 12h) esvai a faixa às 4h e às 10h30.
const ENDS_FADE = "conic-gradient(from 0deg,transparent 108deg,black 140deg,black 270deg,transparent 325deg)";
// Cor do grupo (aceita hsl(var(--x)) via color-mix): cheia e mais escura embaixo; com suporte, desfoca a foto sob a faixa (vidro).
const GLASS =
  "[background:linear-gradient(180deg,color-mix(in_srgb,var(--c)_80%,transparent)_25%,color-mix(in_srgb,var(--c)_94%,transparent)_55%,color-mix(in_srgb,var(--c)_86%,black)_100%)] " +
  "supports-[backdrop-filter]:[backdrop-filter:blur(var(--b))] supports-[backdrop-filter]:[-webkit-backdrop-filter:blur(var(--b))]";
const TEXT_ARC = "M7.86 30.35A46.5 46.5 0 0 0 92.14 69.65";

export function AvatarBadge({ src, name, alt, size = 40, badge, className }: AvatarBadgeProps) {
  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const showText = !!badge && size >= AVATAR_BADGE_TEXT_MIN_SIZE;
  // Anel branco do protótipo: ~3% do diâmetro com texto.
  const border = !badge ? 0 : showText ? Math.max(3, Math.round(size * 0.031)) : 2;
  return (
    <span
      className={cn(
        "relative inline-block shrink-0 rounded-full border-solid border-background bg-background",
        badge && (showText ? "shadow-lg" : "shadow-sm"),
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
              maskImage: `${BAND_MASK}, ${ENDS_FADE}`,
              WebkitMaskImage: `${BAND_MASK}, ${ENDS_FADE}`,
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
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
                  <filter id={`${id}-s`} x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="0.5" stdDeviation="0.5" floodOpacity="0.35" />
                  </filter>
                </defs>
                <path id={`${id}-t`} d={TEXT_ARC} />
                <text
                  fill="white"
                  fontSize={badgeTextSize(badge.text)}
                  fontWeight="700"
                  letterSpacing="2.8"
                  textAnchor="middle"
                  filter={`url(#${id}-s)`}
                >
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
