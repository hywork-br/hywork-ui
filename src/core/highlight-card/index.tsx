import * as React from "react";

import { BLOCK_TOKENS, THEME_PRIMARY, THEME_TEXT, withAlpha } from "../../blocks/index";
import { cn } from "../../lib/cn";
import { BadgeGroup, type BadgeItem } from "../badge-group";
import { Button } from "../button";
import { BlockIcon, ElementShell, WEIGHT, WHITE, targetProps, textStyle, upper, type BlockElementProps } from "../block-element";

export interface HighlightStat {
  value: string;
  caption: string;
}

export interface HighlightCardProps extends Omit<BlockElementProps, "title"> {
  /** `dark`: fundo na cor do texto. `light`: fundo branco. `note`: só a barra de 3px e o texto. */
  model?: "dark" | "light" | "note";
  overtitle?: string;
  /** O título do card, em h3. */
  title?: string;
  /** Trecho do título que sai em itálico e na cor principal. */
  titleHighlight?: string;
  text?: string;
  /** Até 4 pares de valor e legenda, com divisória entre eles. */
  stats?: HighlightStat[];
  badges?: BadgeItem[];
  /** Nome em `BLOCK_ICON_NAMES`, no canto superior direito. */
  icon?: string;
  buttonLabel?: string;
  buttonHref?: string;
  buttonTarget?: "_self" | "_blank";
}

/** Card de destaque (HCK-889, US-08): curiosidade, aviso ou frase que precisa se destacar do texto em volta. */
const HighlightCard = React.forwardRef<HTMLDivElement, HighlightCardProps>(
  (
    {
      model = "dark", overtitle, title, titleHighlight, text, stats = [], badges = [], icon, buttonLabel, buttonHref, buttonTarget,
      textColor, titleColor, accentColor = THEME_PRIMARY, backgroundColor, ...shell
    },
    ref,
  ) => {
    const dark = model === "dark";
    const note = model === "note";
    // No escuro, a letra é branca (a cor do texto do tema é o fundo). Nos outros, a cor do texto do tema.
    const fg = dark ? WHITE : (textColor ?? THEME_TEXT);
    const heading = titleColor ?? fg;
    const divider = dark ? withAlpha(WHITE, 0.2) : BLOCK_TOKENS.divider.color;
    const [before, after] = titleHighlight && title?.includes(titleHighlight) ? title.split(titleHighlight, 2) : [title ?? "", undefined];
    const empty = !overtitle && !title && !text && !stats.length && !badges.length;
    const frame = note
      ? { ...shell, backgroundColor: "transparent", border: { width: BLOCK_TOKENS.border.width, color: BLOCK_TOKENS.divider.color, style: "solid", radius: shell.border?.radius ?? { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 } }, padding: { top: 0, right: 0, bottom: 0, left: 0 } }
      : { ...shell, backgroundColor: backgroundColor ?? (dark ? (textColor ?? THEME_TEXT) : WHITE) };
    return (
      <div ref={ref}>
        <ElementShell name="HighlightCard" isEmpty={empty} emptyMessage="Preencha o card de destaque." textColor={fg} {...frame}>
          <div data-model={model} className={cn("flex items-start justify-between gap-4", note && "pl-4")} style={note ? { borderLeft: `3px solid ${accentColor}` } : undefined}>
            <div className="min-w-0 flex-1">
              {overtitle && <p style={{ ...textStyle("caption", accentColor), fontWeight: 600, letterSpacing: 2 }}>{upper(overtitle)}</p>}
              {title && (
                <h3
                  className="mt-1"
                  style={{
                    color: heading,
                    fontSize: shell.titleSize ?? BLOCK_TOKENS.typography.featureTitle.fontSize,
                    fontWeight: WEIGHT[shell.titleWeight ?? "semibold"],
                    lineHeight: BLOCK_TOKENS.typography.featureTitle.lineHeight,
                  }}
                >
                  {before}
                  {after !== undefined && <em style={{ color: accentColor }}>{titleHighlight}</em>}
                  {after}
                </h3>
              )}
              {text && <p className="mt-2 whitespace-pre-line" style={textStyle(note ? "caption" : "body", fg, !dark)}>{text}</p>}
              {!!stats.length && (
                <dl className="mt-4 flex flex-col sm:flex-row">
                  {stats.slice(0, 4).map((stat, index) => (
                    <div
                      key={index}
                      className={cn("py-2 sm:py-0", index > 0 && "border-t sm:border-l sm:border-t-0 sm:pl-6", index < stats.length - 1 && "sm:pr-6")}
                      style={{ borderColor: divider }}
                    >
                      <dd style={{ color: accentColor, fontSize: BLOCK_TOKENS.typography.featureTitle.fontSize, fontWeight: WEIGHT.semibold, lineHeight: 1.2 }}>{stat.value}</dd>
                      <dt style={textStyle("body", fg, !dark)}>{stat.caption}</dt>
                    </div>
                  ))}
                </dl>
              )}
              {!!badges.length && (
                <BadgeGroup items={badges.slice(0, 4)} variant={dark ? "dark" : "soft"} accentColor={accentColor} margin={{ top: 16, right: 0, bottom: 0, left: 0 }} />
              )}
              {buttonLabel && buttonHref && (
                <Button asChild size="sm" className="mt-4 rounded-lg" style={{ borderRadius: "var(--hw-btn-radius, 0.5rem)" }}>
                  <a href={buttonHref} {...targetProps(buttonTarget)}>{buttonLabel}</a>
                </Button>
              )}
            </div>
            {icon && !note && (
              <span className="shrink-0" style={{ color: accentColor }}>
                <BlockIcon name={icon} size={32} />
              </span>
            )}
          </div>
        </ElementShell>
      </div>
    );
  },
);
HighlightCard.displayName = "HighlightCard";

export { HighlightCard };
