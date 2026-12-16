import * as React from "react";

import { Badge as CoreBadge } from "../../core/badge";
import type { BadgeProps as CoreBadgeProps } from "../../core/badge";
import { contrastRatio, hslToRgb, parseHex, rgbToHsl, AA_CONTRAST } from "../../theme/brand";

/**
 * Selo do portal (HCK-137).
 *
 * - **Indicador de status**: pílula em tom suave por estado (opção B). O tom
 *   suave é o padrão aqui; `tone="solid"` continua valendo.
 * - **Etiqueta de categoria**: `color` recebe a cor da categoria (dado
 *   cadastrado pelo cliente, em `#rgb` ou `#rrggbb`) e a pílula fica em tom
 *   claro nessa cor, com o texto escurecido até 4,5:1. Sem `color`, é a pílula
 *   cinza neutra do design system. Única entrada de cor por prop do portal.
 */
export type BadgeProps = CoreBadgeProps;

const FUNDO = 0.15;

/** Cor do texto: a categoria, escurecida até passar 4,5:1 sobre o fundo claro (sobre branco). */
function categoryStyle(color: string): React.CSSProperties | undefined {
  const rgb = parseHex(color);
  if (!rgb) return undefined;
  const mix = (c: number) => Math.round(255 * (1 - FUNDO) + c * FUNDO);
  const fundo = rgbToHsl([mix(rgb[0]), mix(rgb[1]), mix(rgb[2])]);
  const [h, s, l] = rgbToHsl(rgb);
  let luz = l;
  while (luz > 0 && contrastRatio([h, s, luz], fundo) < AA_CONTRAST) luz -= 1;
  const [r, g, b] = rgb;
  return {
    backgroundColor: `rgba(${r}, ${g}, ${b}, ${FUNDO})`,
    color: `rgb(${hslToRgb([h, s, luz]).map(Math.round).join(", ")})`,
  };
}

function Badge({ tone = "subtle", color, variant, style, ...props }: BadgeProps) {
  const categoria = color ? categoryStyle(color) : undefined;
  return (
    <CoreBadge
      tone={tone}
      variant={categoria ? "neutral" : variant}
      style={categoria ? { ...categoria, ...style } : style}
      {...props}
    />
  );
}

export { Badge };
